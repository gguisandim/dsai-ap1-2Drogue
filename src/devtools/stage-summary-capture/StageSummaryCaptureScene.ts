import Phaser from 'phaser';
import { GameSessionService } from '../../application/stages';
import { StageMapRenderer } from '../../presentation/stages/StageMapRenderer';
import { LEGACY_RESOLVED_STAGE_PRESENTATION } from '../../stages';

const CAPTURE_WIDTH = 460;
const CAPTURE_HEIGHT = 250;
const CAPTURE_FOCUS: Readonly<Record<string, { x: number; y: number; zoom?: number }>> = {
  level_01_forgotten_passage: { x: 22.5, y: 8.5 },
  level_01_vestibule: { x: 21, y: 16.5 },
  level_02_nave: { x: 20, y: 12.5, zoom: 0.75 },
  level_03_vigrid_streets: { x: 20, y: 9, zoom: 0.75 },
  level_04_colosseum: { x: 20, y: 12.5, zoom: 0.42 },
  level_05_clocktower: { x: 20, y: 12.5, zoom: 0.42 },
  level_06_inferno: { x: 20, y: 12.5, zoom: 0.42 },
  level_07_witches_crypt: { x: 20, y: 12.5, zoom: 0.42 },
  level_09_limbo: { x: 20, y: 11, zoom: 0.55 },
  level_10_ithavoll: { x: 20, y: 12, zoom: 0.63 },
  verse_01_atrium: { x: 22, y: 8, zoom: 0.66 },
  verse_02_galeria: { x: 25, y: 8.5, zoom: 0.59 },
  verse_03_santuario: { x: 27, y: 9.5, zoom: 0.54 },
};

function previewMultiplier(options: URLSearchParams, name: string): number {
  const input = options.get(name);
  if (input === null || input === '') return 1;
  const value = Number(input);
  return Number.isFinite(value) ? Math.max(0, Math.min(2, value)) : 1;
}

interface StageSummaryCaptureData {
  readonly stageId: string;
  readonly presentationVariantId?: string;
}

interface StageSummaryCaptureState {
  readonly status: 'rendering' | 'ready' | 'error';
  readonly stageId: string;
  readonly presentationVariantId?: string;
  readonly title?: string;
  readonly renderer?: 'webgl' | 'canvas';
  readonly renderSetupMs?: number;
  readonly rendererHeapBytes?: number;
  readonly profile?: {
    readonly meanFps: number;
    readonly minFps: number;
    readonly medianMs: number;
    readonly p95Ms: number;
    readonly sceneObjects: number;
    readonly effects: number;
    readonly activeEffects: number;
    readonly animations: number;
  };
  readonly error?: string;
}

declare global {
  interface Window {
    __UMBRA_STAGE_SUMMARY_CAPTURE__?: StageSummaryCaptureState;
  }
}

export class StageSummaryCaptureScene extends Phaser.Scene {
  private captureData!: StageSummaryCaptureData;

  public constructor() {
    super({ key: 'StageSummaryCaptureScene' });
  }

  public init(data: StageSummaryCaptureData): void {
    this.captureData = data;
  }

  public create(): void {
    const { stageId, presentationVariantId } = this.captureData;
    this.setCaptureState({ status: 'rendering', stageId, presentationVariantId });
    const service = new GameSessionService();
    const started = service.startIndividualStage(stageId, {
      ...(presentationVariantId ? { presentationVariantId } : {}),
    });
    if (!started.ok) {
      this.fail(`${started.error.code}: ${started.error.message}`);
      return;
    }

    try {
      const loaded = started.value.loadedStage;
      const { level } = loaded;
      const options = new URLSearchParams(window.location.search);
      const limit = Number(options.get('stageSummaryAmbientLimit'));
      const inspect = options.has('stageSummaryInspector');
      const resolved = options.has('stageSummaryLegacy')
        ? LEGACY_RESOLVED_STAGE_PRESENTATION
        : loaded.presentation;
      const intensity = previewMultiplier(options, 'stageSummaryIntensity');
      const range = previewMultiplier(options, 'stageSummaryRange');
      const layer = options.get('stageSummaryLayer');
      const animationMs = Number(options.get('stageSummaryAnimationMs'));
      const animationClock = options.has('stageSummaryAnimationMs') && Number.isFinite(animationMs)
        ? () => animationMs
        : undefined;
      const presentation = resolved?.ambientBudget !== undefined ? {
        ...resolved,
        ambientBudget: Number.isInteger(limit) && limit > 0 && limit <= 64 ? limit : resolved.ambientBudget,
        effects: inspect ? resolved.effects
          .filter(effect => layer === 'lights' ? !!effect.falloff : layer === 'particles' ? !effect.falloff : layer !== 'none')
          .map(effect => effect.falloff ? {
            ...effect,
            alpha: Math.min(0.85, effect.alpha * intensity),
            radius: Math.max(1, Math.min(256, (effect.radius ?? 24) * range)),
          } : effect) : resolved.effects,
      } : resolved;
      if (!presentation) {
        this.fail(`Resolved stage presentation is missing: ${stageId}.`);
        return;
      }
      const mapWidth = (level.tileMap[0]?.length ?? 0) * presentation.tileSize;
      const mapHeight = level.tileMap.length * presentation.tileSize;
      const camera = this.cameras.main
        .setViewport(0, 0, CAPTURE_WIDTH, CAPTURE_HEIGHT)
        .setRoundPixels(true);
      camera.setBounds(
        0,
        0,
        Math.max(CAPTURE_WIDTH, mapWidth),
        Math.max(CAPTURE_HEIGHT, mapHeight),
      );
      const focus = CAPTURE_FOCUS[stageId];
      if (focus?.zoom !== undefined) camera.setZoom(focus.zoom);
      camera.centerOn(
        focus ? focus.x * presentation.tileSize : mapWidth / 2,
        focus ? focus.y * presentation.tileSize : mapHeight / 2,
      );

      const renderStartedAt = performance.now();
      const rendered = new StageMapRenderer().render(
        this,
        level,
        presentation,
        this.physics.add.staticGroup(),
        false,
        inspect ? () => {
          const pointer = this.input.activePointer;
          const point = camera.getWorldPoint(pointer.x, pointer.y);
          return { x: point.x, y: point.y, depth: 5 };
        } : undefined,
        animationClock,
      );
      const renderSetupMs = performance.now() - renderStartedAt;
      const chromiumPerformance: Performance & { memory?: { usedJSHeapSize: number } } = performance;
      const rendererHeapBytes = chromiumPerformance.memory?.usedJSHeapSize;

      const ready = (profile?: StageSummaryCaptureState['profile']): void => {
        this.setCaptureState({
          status: 'ready',
          stageId,
          presentationVariantId,
          title: loaded.manifest.title,
          renderer: this.game.renderer.type === Phaser.WEBGL ? 'webgl' : 'canvas',
          renderSetupMs,
          rendererHeapBytes,
          profile,
        });
        if (inspect && profile) {
          const stats = document.createElement('output');
          stats.textContent = `Efeitos ativos ${profile.activeEffects}/${profile.effects} · ${profile.meanFps.toFixed(1)} FPS · p95 ${profile.p95Ms.toFixed(1)} ms`;
          stats.style.cssText = 'position:fixed;top:8px;left:8px;z-index:10;background:#191c1a;color:#fff;padding:6px';
          document.body.append(stats);
          this.events.once('shutdown', () => stats.remove());
        }
      };
      this.time.delayedCall(100, () => {
        if (!options.has('stageSummaryProfile')) {
          ready();
          return;
        }
        this.sampleFrames(intervals => {
          const sorted = [...intervals].sort((a, b) => a - b);
          ready({
            meanFps: 1000 * sorted.length / sorted.reduce((sum, value) => sum + value, 0),
            minFps: 1000 / sorted[sorted.length - 1],
            medianMs: sorted[Math.floor(sorted.length / 2)],
            p95Ms: sorted[Math.ceil(sorted.length * 0.95) - 1],
            sceneObjects: rendered.images.length + rendered.environmentObjects.length,
            effects: rendered.effectObjects.length,
            activeEffects: rendered.effectObjects.filter(effect => effect.visible).length,
            animations: rendered.animationCount,
          });
        });
      });
    } catch (error) {
      this.fail(error instanceof Error ? error.message : String(error));
    }
  }

  private sampleFrames(report: (intervals: readonly number[]) => void): void {
    const intervals: number[] = [];
    let previous: number | undefined;
    let request: number;
    const cancel = () => cancelAnimationFrame(request);
    const sample = (now: number): void => {
      if (previous !== undefined) intervals.push(now - previous);
      previous = now;
      if (intervals.length < 45) {
        request = requestAnimationFrame(sample);
      } else {
        this.events.off('shutdown', cancel);
        report(intervals);
      }
    };
    request = requestAnimationFrame(sample);
    this.events.once('shutdown', cancel);
  }

  private fail(error: string): void {
    this.setCaptureState({
      status: 'error',
      stageId: this.captureData.stageId,
      presentationVariantId: this.captureData.presentationVariantId,
      error,
    });
    console.error('Stage summary capture failed.', error);
  }

  private setCaptureState(state: StageSummaryCaptureState): void {
    globalThis.window.__UMBRA_STAGE_SUMMARY_CAPTURE__ = Object.freeze(state);
  }
}
