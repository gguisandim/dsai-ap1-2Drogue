/** @jest-environment jsdom */
import { GameSessionService } from '../application/stages';
import { LEVEL_04_COLOSSEUM } from '../data/LevelData';
import { composeEnvironmentalDecorations } from '../data/composeEnvironmentalDecorations';
import { composeColosseumDecorations } from '../data/ColosseumEnvironment';
import { SoundManager } from '../managers/SoundManager';
import { sampleSpatialAudio } from '../managers/SpatialStageAudio';
import {
  CampaignGraphGenerator,
  LEGACY_RESOLVED_STAGE_PRESENTATION,
  StageVisualRegistry,
} from '../stages';
import { WorldLabDataService } from '../devtools/world-lab';
import { WORLD_LAB_FIXTURE_CATALOG } from '../devtools/world-lab/fixtures/fixtureCatalog';
import { renderStageInspector } from '../devtools/world-lab/ui/StageInspectorView';

class FakeParam {
  public values: number[] = [];
  public setValueAtTime(value: number): void { this.values.push(value); }
  public setTargetAtTime(value: number): void { this.values.push(value); }
  public exponentialRampToValueAtTime(value: number): void { this.values.push(value); }
  public cancelScheduledValues(): void {}
}

class FakeOscillator {
  public type = 'sine';
  public frequency = new FakeParam();
  public stopped = 0;
  public disconnected = 0;
  public connect(): void {}
  public disconnect(): void { this.disconnected += 1; }
  public start(): void {}
  public stop(): void { this.stopped += 1; }
}

class FakeGain {
  public gain = new FakeParam();
  public destination?: unknown;
  public disconnected = 0;
  public connect(destination: unknown): void { this.destination = destination; }
  public disconnect(): void { this.disconnected += 1; }
}

class FakePanner {
  public pan = new FakeParam();
  public destination?: unknown;
  public disconnected = 0;
  public connect(destination: unknown): void { this.destination = destination; }
  public disconnect(): void { this.disconnected += 1; }
}

class FakeAudioContext {
  public state: 'running' | 'suspended' = 'running';
  public currentTime = 10;
  public destination = {};
  public oscillators: FakeOscillator[] = [];
  public gains: FakeGain[] = [];
  public panners: FakePanner[] = [];
  public createOscillator(): OscillatorNode {
    const value = new FakeOscillator();
    this.oscillators.push(value);
    return value as unknown as OscillatorNode;
  }
  public createGain(): GainNode {
    const value = new FakeGain();
    this.gains.push(value);
    return value as unknown as GainNode;
  }
  public createStereoPanner(): StereoPannerNode {
    const value = new FakePanner();
    this.panners.push(value);
    return value as unknown as StereoPannerNode;
  }
  public async resume(): Promise<void> { this.state = 'running'; }
  public reset(): void {
    this.state = 'running';
    this.currentTime = 10;
    this.oscillators = [];
    this.gains = [];
    this.panners = [];
  }
}

describe('Colosseum environment and spatial audio', () => {
  it('enforces minimum spacing in environmental region composition while preserving legacy behavior', () => {
    const map = [[0, 0, 0, 0, 0, 0, 0, 0, 0]];
    const spaced = composeEnvironmentalDecorations(map, [{
      id: 'row', bounds: [0, 0, 8, 0], tiles: [0], minimumSpacing: 3,
      props: [{ type: 'a' }, { type: 'b' }, { type: 'c' }],
    }], []);
    expect(spaced).toHaveLength(3);
    for (let i = 0; i < spaced.length; i += 1) {
      for (let j = i + 1; j < spaced.length; j += 1) {
        expect(Math.max(Math.abs(spaced[i].x - spaced[j].x), Math.abs(spaced[i].y - spaced[j].y))).toBeGreaterThanOrEqual(3);
      }
    }
    expect(() => composeEnvironmentalDecorations(map, [{
      id: 'too-tight', bounds: [0, 0, 4, 0], tiles: [0], minimumSpacing: 3,
      props: [{ type: 'a' }, { type: 'b' }, { type: 'c' }],
    }], [])).toThrow('Insufficient spaced decoration tiles');
    expect(() => composeEnvironmentalDecorations(map, [{
      id: 'bad-spacing', bounds: [0, 0, 4, 0], tiles: [0], minimumSpacing: 0,
      props: [{ type: 'a' }],
    }], [])).toThrow('Invalid environmental region spacing');
  });

  it('composes Colosseum sectors clear of actors, patrols, waves and items and retains original adversaries', () => {
    const service = new GameSessionService();
    const result = service.startIndividualStage(LEVEL_04_COLOSSEUM.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { level, presentation } = result.value.loadedStage;
    expect(presentation?.themeId).toBe('theme.colosseum.arena');
    expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
    expect(level.tileMap).toEqual(LEVEL_04_COLOSSEUM.tileMap);
    expect(level.enemies).toEqual(LEVEL_04_COLOSSEUM.enemies);
    expect(level.waves).toEqual(LEVEL_04_COLOSSEUM.waves);
    expect(level.items).toEqual(LEVEL_04_COLOSSEUM.items);
    expect(level.music).toBe('ost_colosseum');

    const authored = LEVEL_04_COLOSSEUM.decorations.filter(prop =>
      prop.type !== 'colosseum.trophy' && prop.type !== 'colosseum.rubble');
    expect(authored).toHaveLength(18);
    const additions = LEVEL_04_COLOSSEUM.decorations.filter(prop =>
      prop.type === 'colosseum.trophy' || prop.type === 'colosseum.rubble');
    expect(additions).toHaveLength(6);

    const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
    const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items];
    for (const prop of additions) {
      expect(level.tileMap[prop.y][prop.x]).toBe(0);
      expect(reserved.some(point => point.x === prop.x && point.y === prop.y)).toBe(false);
    }
    for (const { type } of level.decorations) {
      expect(presentation?.decorations[type]?.textureKey).toBe('colosseum_sandstone');
    }
    expect(composeColosseumDecorations({
      ...LEVEL_04_COLOSSEUM,
      decorations: authored.map(item => ({ ...item, type: item.type.replace(/^colosseum\./, '') })),
    })).toEqual(LEVEL_04_COLOSSEUM.decorations);
    expect(service.registry.get('level_07_witches_crypt')?.manifest.presentation?.enemySprites).toBeUndefined();
  });

  it('samples spatial audio attenuation and validates emitter constraints in the visual registry', () => {
    expect(sampleSpatialAudio({ x: 10, y: 10, radius: 10 }, { x: 10, y: 10 }, 0.4)).toEqual({ gain: 0.4, pan: 0 });
    expect(sampleSpatialAudio({ x: 10, y: 10, radius: 10 }, { x: 20, y: 10 }, 0.4)).toEqual({ gain: 0, pan: -1 });
    expect(sampleSpatialAudio({ x: 20, y: 10, radius: 10 }, { x: 5, y: 10 }, 0.4)).toEqual({ gain: 0, pan: 1 });
    const mid = sampleSpatialAudio({ x: 15, y: 10, radius: 10 }, { x: 10, y: 10 }, 0.4);
    expect(mid.gain).toBeCloseTo(0.1, 6);
    expect(mid.pan).toBeCloseTo(0.5, 6);
    expect(sampleSpatialAudio({ x: 10, y: 10, radius: 0 }, { x: 10, y: 10 }, 0.4)).toEqual({ gain: 0, pan: 0 });

    const service = new GameSessionService();
    const manifest = service.registry.get(LEVEL_04_COLOSSEUM.id)!.manifest;
    const chapter = service.registry.getChapter(manifest.chapterId)!;
    const registry = new StageVisualRegistry();
    registry.registerChapter({
      ...chapter,
      id: 'chapter.colosseum.invalid-emitters',
      stageIds: [],
      entryStageId: LEVEL_04_COLOSSEUM.id,
      visualResources: {
        ...chapter.visualResources!,
        audioProfiles: [{
          id: 'audio.colosseum.invalid',
          masterVolume: 0.5,
          emitters: [
            { id: 'emitter.ok.1', soundId: 'sound.colosseum.ring-breeze', x: 1, y: 1, radius: 10 },
            { id: 'emitter.ok.1', soundId: 'sound.colosseum.ring-breeze', x: -1, y: 1, radius: 45 },
            { id: 'emitter.ok.3', soundId: 'sound.missing', x: 2, y: 2, radius: 5 },
            { id: 'emitter.ok.4', soundId: 'sound.colosseum.ring-breeze', x: 3, y: 3, radius: 5 },
            { id: 'emitter.ok.5', soundId: 'sound.colosseum.ring-breeze', x: 4, y: 4, radius: 5 },
            { id: 'emitter.ok.6', soundId: 'sound.colosseum.ring-breeze', x: 5, y: 5, radius: 5 },
            { id: 'emitter.ok.7', soundId: 'sound.colosseum.ring-breeze', x: 6, y: 6, radius: 5 },
          ],
        }],
      },
    });
    expect(registry.diagnostics().map(item => item.code)).toEqual(expect.arrayContaining([
      'stage.visual.audio-profile.emitter-invalid',
      'stage.visual.audio-profile.sound-missing',
    ]));
  });

  it('drives stereo panner gains across listener motion, pause, resume, disable and shutdown', async () => {
    const context = new FakeAudioContext();
    const previousAudioContext = (window as unknown as { AudioContext?: unknown }).AudioContext;
    (window as unknown as { AudioContext: unknown }).AudioContext = function AudioContext() { return context; };
    try {
      SoundManager.stopStageAudio();
      SoundManager.setEnabled(true);
      const profile = new GameSessionService().startIndividualStage(LEVEL_04_COLOSSEUM.id);
      if (!profile.ok) throw new Error('Colosseum failed to load');
      const audio = profile.value.loadedStage.presentation!.audio!;
      expect(audio.emitters).toHaveLength(3);

      await expect(SoundManager.applyStageAudio(audio)).resolves.toBe('started');
      expect(context.oscillators).toHaveLength(3);
      expect(context.panners).toHaveLength(3);

      SoundManager.updateStageListener(3, 12, false);
      const westGain = context.gains[3].gain.values.at(-1) ?? 0;
      const westPan = context.panners[0].pan.values.at(-1) ?? 99;
      expect(westGain).toBeCloseTo(0.045 * 0.65, 5);
      expect(westPan).toBeCloseTo(0, 5);

      context.currentTime += 0.2;
      SoundManager.updateStageListener(3, 12, true);
      expect(context.gains[3].gain.values.at(-1)).toBe(0);

      context.currentTime += 0.2;
      SoundManager.updateStageListener(20, 21, false);
      expect(context.gains[5].gain.values.at(-1) ?? 0).toBeCloseTo(0.036 * 0.65, 5);

      SoundManager.setEnabled(false);
      expect(SoundManager.stageAudioState()).toEqual({ loopCount: 0 });
      expect(context.oscillators.every(osc => osc.stopped === 1 && osc.disconnected === 1)).toBe(true);
      expect(context.panners.every(panner => panner.disconnected === 1)).toBe(true);
    } finally {
      SoundManager.stopStageAudio();
      SoundManager.setEnabled(true);
      (window as unknown as { AudioContext?: unknown }).AudioContext = previousAudioContext;
    }
  });

  it('projects spatial audio emitters in World Lab and renders them in the inspector', () => {
    const service = new GameSessionService();
    const generated = new CampaignGraphGenerator().generate({
      campaignId: 'world-lab.colosseum',
      campaignRevision: 1,
      catalogRevision: 1,
      runId: 'world-lab.colosseum.run',
      runSeed: 'world-lab.colosseum.seed',
      templates: WORLD_LAB_FIXTURE_CATALOG,
      context: { flags: {}, completedEventIds: [], revealedBeatIds: [] },
    });
    if (!generated.ok) throw generated.error;
    const target = generated.value.nodes[0];
    const graph = {
      ...generated.value,
      nodes: generated.value.nodes.map(node => node.id === target.id
        ? { ...node, stageId: LEVEL_04_COLOSSEUM.id }
        : node),
    };
    const projected = new WorldLabDataService({ registry: service.registry }).generateGraph('world-lab.colosseum.seed', graph);
    if (!projected.ok) throw projected.error;
    const stage = projected.value.stages.find(item => item.nodeId === target.id)!;
    expect(stage.visualPresentation?.audio?.emitters).toEqual([
      { id: 'emitter.colosseum.west-stands', x: 3, y: 12, radius: 16, volume: 0.045 * 0.65 },
      { id: 'emitter.colosseum.east-stands', x: 36, y: 12, radius: 16, volume: 0.045 * 0.65 },
      { id: 'emitter.colosseum.gate', x: 20, y: 21, radius: 15, volume: 0.036 * 0.65 },
    ]);

    document.body.innerHTML = '<div id="inspector"></div>';
    const root = document.querySelector('#inspector') as HTMLElement;
    renderStageInspector(
      root,
      stage,
      {},
      false,
      true,
      { selectTile: () => undefined, selectPhysicalExit: () => undefined },
      { entities: true, decorations: true, exits: true },
    );
    expect(root.textContent).toContain('Fontes sonoras:');
    expect(root.textContent).toContain('emitter.colosseum.gate (20, 21)');
    expect(root.querySelectorAll('[data-audio-emitter]')).toHaveLength(3);
  });
});
