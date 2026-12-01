import type {
  WorldLabSelection,
  WorldLabStageMarker,
  WorldLabStageValidation,
  WorldLabStageView,
  WorldLabValidationCheck,
} from '../contracts';
import { installSvgPanZoom, svgElement } from './svgInteraction';
import {
  WORLD_LAB_PT_BR,
  localizeArtWarning,
  localizeEvidence,
  localizeMarker,
  localizeStatus,
  localizeValidationStatus,
} from './WorldLabPtBr';

export interface StageInspectorCallbacks {
  readonly selectTile: (x: number, y: number) => void;
  readonly selectPhysicalExit: (physicalExitId: string) => void;
  readonly selectValidationCheck?: (checkId: string) => void;
}

export interface StageInspectorLayers {
  readonly entities?: boolean;
  readonly decorations?: boolean;
  readonly exits?: boolean;
}

export interface StageInspectorValidation {
  readonly static?: WorldLabStageValidation;
  readonly runtimeChecks?: readonly WorldLabValidationCheck[];
  readonly selectedCheckId?: string;
}

function renderAmbientPreview(stageId: string, budget: number): HTMLFormElement {
  const form = document.createElement('form');
  form.action = new URL('./', window.location.href).href;
  form.target = '_blank';
  form.rel = 'noopener';
  for (const [name, value] of Object.entries({
    stageSummaryCapture: '1', stageSummaryProfile: '1', stageSummaryInspector: '1', stageId,
  })) {
    const input = document.createElement('input');
    Object.assign(input, { type: 'hidden', name, value });
    form.append(input);
  }
  for (const [name, title, value, min, max, step] of [
    ['stageSummaryIntensity', 'Intensidade', '1', '0', '2', '0.1'],
    ['stageSummaryRange', 'Alcance', '1', '0', '2', '0.1'],
    ['stageSummaryAmbientLimit', 'Limite de efeitos', String(budget), '1', '64', '1'],
  ]) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    Object.assign(input, { type: 'number', name, value, min, max, step, required: true });
    label.append(title, input);
    form.append(label);
  }
  const label = document.createElement('label');
  const layers = document.createElement('select');
  layers.name = 'stageSummaryLayer';
  for (const [value, title] of [['all', 'Todas'], ['lights', 'Luzes'], ['particles', 'Partículas'], ['none', 'Ocultas']]) {
    const option = document.createElement('option');
    Object.assign(option, { value, textContent: title });
    layers.append(option);
  }
  label.append('Camadas', layers);
  const preview = document.createElement('button');
  preview.type = 'submit';
  preview.textContent = 'Medir prévia ambiental';
  form.append(label, preview);
  return form;
}

function validationCheckClass(status: WorldLabValidationCheck['status']): string {
  return `wl-validation-check wl-validation-check--${status.toLowerCase()}`;
}

function regionStatusClass(status: WorldLabStageValidation['result']): string {
  return `wl-validation-region wl-validation-region--${status.toLowerCase()}`;
}

function pointLabel(point: { readonly x: number; readonly y: number }): string {
  return `${point.x}, ${point.y}`;
}

const TILE_COLORS: Readonly<Record<number, string>> = Object.freeze({
  0: '#263849', 1: '#0c1520', 2: '#44515f', 3: '#174f68', 4: '#8f2e1f',
  5: '#1f9d74', 6: '#80662b', 7: '#8a5a24', 8: '#1e8f63', 9: '#7e2b4d',
});

const MARKER_LABEL: Readonly<Record<WorldLabStageMarker['kind'], string>> = Object.freeze({
  spawn: 'S', enemy: 'E', boss: 'B', item: 'I', npc: 'N', anchor: 'A',
  'section-exit': '↗', 'physical-exit': 'X', decoration: 'D', 'decoration-animation': '↻',
});

function markerClass(marker: WorldLabStageMarker): string {
  return `wl-marker wl-marker--${marker.kind}`;
}

export function renderStageInspector(
  container: HTMLElement,
  stage: WorldLabStageView | undefined,
  selection: WorldLabSelection,
  showGrid: boolean,
  showOverlays: boolean,
  callbacks: StageInspectorCallbacks,
  layers: StageInspectorLayers = {},
  validation: StageInspectorValidation = {},
): void {
  container.replaceChildren();
  if (!stage) {
    const empty = document.createElement('div');
    empty.className = 'wl-empty';
    empty.textContent = WORLD_LAB_PT_BR.empty.stage;
    container.append(empty);
    return;
  }
  const size = 22;
  if (stage.visualPresentation) {
    const visual = document.createElement('div');
    visual.className = 'wl-stage-visual-meta';
    const tiles = stage.visualPresentation.tiles ?? [];
    const spritesheets = stage.visualPresentation.spritesheets ?? [];
    const origins = stage.visualPresentation.assetOrigins ?? [];
    const decorations = stage.visualPresentation.decorations ?? [];
    const artAssets = stage.visualPresentation.artAssets ?? [];
    visual.textContent = [
      `Tema: ${stage.visualPresentation.themeId}`,
      `Variante: ${stage.visualPresentation.variantId ?? WORLD_LAB_PT_BR.labels.defaultVariant}`,
      `Tileset: ${stage.visualPresentation.tilesetId}`,
      `Recursos: ${stage.visualPresentation.textureKeys.join(', ') || 'nenhum'}`,
      `Tiles lógicos: ${tiles.map(tile => `${tile.logicalId}→${tile.textureKey}`
        + `${tile.frame !== undefined ? `#${tile.frame}` : ''}`).join(', ') || 'nenhum'}`,
      `Folhas de sprites: ${spritesheets.map(sheet => `${sheet.textureKey}`
        + `${sheet.frameWidth && sheet.frameHeight ? ` ${sheet.frameWidth}x${sheet.frameHeight}` : ''}`
        + `${sheet.frameCount !== undefined ? ` (${sheet.frameCount} frames)` : ''}`).join(', ') || 'nenhum'}`,
      `Decorações: ${decorations.map(decoration => `${decoration.id}→${decoration.textureKey}`
        + `${decoration.frame !== undefined ? `#${decoration.frame}` : ''}`).join(', ') || 'nenhuma'}`,
      `Substituições: ${Object.entries(stage.visualPresentation.decorationOverrides ?? {})
        .map(([from, to]) => `${from}→${to}`).join(', ') || 'nenhum'}`,
      `Origem: ${origins.map(origin => `${origin.assetId} (${origin.pack}, ${origin.license})`).join(', ') || 'legado'}`,
      `Escala artística: ${artAssets.map(asset => {
        const source = asset.sourceDimensions ? `${asset.sourceDimensions.width}×${asset.sourceDimensions.height}` : '?';
        const frame = asset.frameDimensions ? `${asset.frameDimensions.width}×${asset.frameDimensions.height}` : '?';
        const rendered = asset.renderedDimensions
          ? `${Math.round(asset.renderedDimensions.width)}×${Math.round(asset.renderedDimensions.height)}` : '?';
        const anchor = asset.anchor ? `${asset.anchor.x},${asset.anchor.y}` : WORLD_LAB_PT_BR.labels.defaultVariant;
        return `${WORLD_LAB_PT_BR.categories[asset.category]}:${asset.id} ${asset.textureKey}${asset.frame !== undefined ? `#${asset.frame}` : ''}`
          + ` fonte ${source} frame ${frame} mundo ${rendered} escala ${asset.scale} âncora ${anchor}`
          + ` camada ${asset.layer} [${localizeStatus(asset.compatibility)}]${asset.warnings.length ? ` ⚠ ${asset.warnings.map(localizeArtWarning).join(',')}` : ''}`;
      }).join(' · ') || 'metadados indisponíveis'}`,
      `Ausentes: ${stage.visualPresentation.missingResourceIds.join(', ') || 'nenhum'}`,
      `Diagnósticos: ${stage.visualPresentation.diagnostics.join(', ') || 'nenhum'}`,
      `NPCs: ${stage.visualPresentation.npcSprites?.map(item => `${item.logicalId}→${item.spriteId}`
        + `${item.frame !== undefined ? `#${item.frame}` : ''}`).join(', ') || WORLD_LAB_PT_BR.labels.fallback}`,
      `Inimigos: ${stage.visualPresentation.enemySprites?.map(item => `${item.logicalId}→${item.spriteId}`
        + `${item.frame !== undefined ? `#${item.frame}` : ''}`).join(', ') || WORLD_LAB_PT_BR.labels.fallback}`,
      `Animações NPC/inimigos: ${[
        ...(stage.visualPresentation.npcSprites ?? []),
        ...(stage.visualPresentation.enemySprites ?? []),
      ].flatMap(item => item.animations).join(', ') || 'nenhuma'}`,
      `Animações ambientais: ${stage.visualPresentation.animations?.map(animation =>
        `${animation.kind}:${animation.id}→${animation.decorationId}`
        + ` (${animation.periodMs} ms; amplitude ${animation.amplitude}`
        + `${animation.syncGroup ? `; grupo ${animation.syncGroup}` : ''})`).join(', ') || 'nenhuma'}`,
      `VFX: ${stage.visualPresentation.effects?.map(effect => `${effect.kind}:${effect.id}`
        + `${effect.count !== undefined ? `×${effect.count}` : ''}`
        + (effect.radius !== undefined ? ` (${effect.x}, ${effect.y}; raio ${effect.radius}px; opacidade ${effect.alpha}; profundidade ${effect.depth}; ${effect.falloff})` : '')
        + (effect.width !== undefined ? ` (${effect.x}, ${effect.y}; ${effect.width}×${effect.height} tiles)` : '')
      ).join(', ') || 'nenhum'}`,
      ...(stage.visualPresentation.decorations?.some(item => item.occlusion) ? [
        `Oclusão: ${stage.visualPresentation.decorations.filter(item => item.occlusion)
          .map(item => `${item.id} · camada ${item.layer} · opacidade ${item.occlusion?.minimumAlpha} · ${item.occlusion?.fadeMs} ms`)
          .join(', ')}`,
      ] : []),
      ...(stage.visualPresentation.ambientBudget !== undefined
        ? [`Limite de VFX ativos: ${stage.visualPresentation.ambientBudget}`] : []),
      `Áudio: ${stage.visualPresentation.audio?.profileId ?? 'silêncio legado'}`,
      ...(stage.visualPresentation.audio?.emitters?.length ? [
        `Fontes sonoras: ${stage.visualPresentation.audio.emitters.map(source =>
          `${source.id} (${source.x}, ${source.y}) · raio ${source.radius} tiles · ganho ${source.volume.toFixed(2)}`).join(', ')}`,
      ] : []),
      `Ambiente: ${stage.visualPresentation.environment
        ? `${stage.visualPresentation.environment.id}, luz ${stage.visualPresentation.environment.lightIntensity}, névoa ${stage.visualPresentation.environment.fog?.opacity ?? 0}`
        : 'legado'}`,
    ].join(' · ');
    container.append(visual);
    const budget = stage.visualPresentation.ambientBudget;
    if (budget !== undefined) container.append(renderAmbientPreview(stage.stageId, budget));
  }
  const svg = svgElement('svg', {
    class: 'wl-stage-svg', role: 'img', 'aria-label': `Mapa da fase ${stage.stageId}`,
  });
  stage.tiles.forEach((row, y) => row.forEach((tile, x) => {
    const rect = svgElement('rect', {
      x: x * size,
      y: y * size,
      width: size,
      height: size,
      fill: TILE_COLORS[tile] ?? '#5b2434',
      class: `wl-tile${showGrid ? ' has-grid' : ''}${selection.tile?.x === x && selection.tile.y === y ? ' is-selected' : ''}`,
      'data-tile': `${x},${y}`,
      'data-selectable': 'true',
    });
    const title = svgElement('title');
    title.textContent = `(${x}, ${y}) · tile ${tile}`;
    rect.append(title);
    rect.addEventListener('click', event => {
      event.stopPropagation();
      callbacks.selectTile(x, y);
    });
    svg.append(rect);
  }));
  const validationData = validation.static ?? stage.validation;
  const validationChecks = [
    ...(validationData?.checks ?? []),
    ...(validation.runtimeChecks ?? []),
  ];
  if (showOverlays && validationData?.routes) {
    const route = (points: readonly { readonly x: number; readonly y: number }[]): string =>
      points.map(point => `${point.x * size + size / 2},${point.y * size + size / 2}`).join(' ');
    svg.append(svgElement('polyline', {
      points: route(validationData.routes.main),
      class: 'wl-validation-route wl-validation-route--main',
      'data-validation-route': 'main',
    }));
    if (validationData.routes.branch) svg.append(svgElement('polyline', {
      points: route(validationData.routes.branch),
      class: 'wl-validation-route wl-validation-route--branch',
      'data-validation-route': 'branch',
    }));
  }
  const markerVisible = (marker: WorldLabStageMarker): boolean => {
    if (marker.kind === 'decoration') return layers.decorations ?? true;
    if (['anchor', 'section-exit', 'physical-exit'].includes(marker.kind)) return layers.exits ?? true;
    return layers.entities ?? true;
  };
  if (showOverlays) stage.markers.filter(markerVisible).forEach(marker => {
    const group = svgElement('g', {
      transform: `translate(${marker.x * size + size / 2} ${marker.y * size + size / 2})`,
      class: markerClass(marker),
      'data-marker-id': marker.id,
      'data-selectable': marker.physicalExitId ? 'true' : 'false',
    });
    group.append(svgElement('circle', { r: marker.kind === 'physical-exit' ? 9 : 7 }));
    const label = svgElement('text', { 'text-anchor': 'middle', y: 3.5 });
    label.textContent = MARKER_LABEL[marker.kind];
    const title = svgElement('title');
    title.textContent = `${localizeMarker(marker.kind)}: ${marker.label} (${marker.x}, ${marker.y})`;
    group.append(label, title);
    if (marker.physicalExitId) {
      group.setAttribute('tabindex', '0');
      const select = (): void => callbacks.selectPhysicalExit(marker.physicalExitId as string);
      group.addEventListener('click', event => { event.stopPropagation(); select(); });
      group.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') select();
      });
    }
    svg.append(group);
  });
  if (showOverlays && validationData) {
    validationData.regions.forEach(region => {
      if (!region.anchor) return;
      const group = svgElement('g', {
        transform: `translate(${region.anchor.x * size + size / 2} ${region.anchor.y * size + size / 2})`,
        class: regionStatusClass(region.status),
        'data-validation-region': region.id,
        'data-selectable': 'true',
      });
      group.append(svgElement('rect', {
        x: -5, y: -5, width: 10, height: 10, transform: 'rotate(45)',
      }));
      const label = svgElement('text', { 'text-anchor': 'middle', y: 3 });
      label.textContent = region.role === 'exit' ? 'X' : region.role === 'objective' ? 'O' : 'R';
      const title = svgElement('title');
      title.textContent = `${region.title} (${region.id}) · ${localizeValidationStatus(region.status)} · ${pointLabel(region.anchor)} · ${region.message}`;
      group.append(label, title);
      group.addEventListener('click', event => {
        event.stopPropagation();
        const check = validationChecks.find(candidate => candidate.regionId === region.id);
        if (check && callbacks.selectValidationCheck) callbacks.selectValidationCheck(check.id);
        else callbacks.selectTile(region.anchor!.x, region.anchor!.y);
      });
      svg.append(group);
    });
  }
  if (showOverlays && validationChecks.length > 0) {
    validationChecks
      .filter(check => check.location &&
        (check.status !== 'PASS' || check.id === validation.selectedCheckId))
      .forEach(check => {
        const location = check.location as { readonly x: number; readonly y: number };
        const group = svgElement('g', {
          transform: `translate(${location.x * size + size / 2} ${location.y * size + size / 2})`,
          class: `${validationCheckClass(check.status)}${check.id === validation.selectedCheckId ? ' is-selected' : ''}`,
          'data-validation-check': check.id,
          'data-selectable': 'true',
        });
        group.append(svgElement('circle', { r: 6 }));
        const label = svgElement('text', { 'text-anchor': 'middle', y: 3 });
        label.textContent = check.status === 'FAIL' ? '!' : check.status === 'UNKNOWN' ? '?' : '✓';
        const title = svgElement('title');
        title.textContent = `${check.code} · ${localizeValidationStatus(check.status)} · ${pointLabel(location)}`
          + ` · ${localizeEvidence(check.evidence)} · ${check.message}`;
        group.append(label, title);
        group.addEventListener('click', event => {
          event.stopPropagation();
          callbacks.selectValidationCheck?.(check.id);
          callbacks.selectTile(location.x, location.y);
        });
        svg.append(group);
      });
  }
  if (showOverlays && stage.visualPresentation?.audio?.emitters?.length) {
    stage.visualPresentation.audio.emitters.forEach(emitter => {
      const group = svgElement('g', {
        transform: `translate(${emitter.x * size + size / 2} ${emitter.y * size + size / 2})`,
        class: 'wl-audio-emitter',
        'data-audio-emitter': emitter.id,
      });
      group.append(svgElement('circle', {
        r: emitter.radius * size,
        fill: 'rgba(122, 208, 224, 0.08)',
        stroke: 'rgba(122, 208, 224, 0.55)',
        'stroke-dasharray': '4 3',
      }));
      group.append(svgElement('circle', { r: 4, fill: '#7ad0e0' }));
      const title = svgElement('title');
      title.textContent = `Fonte sonora: ${emitter.id} (${emitter.x}, ${emitter.y}) · raio ${emitter.radius} tiles · ganho ${emitter.volume.toFixed(2)}`;
      group.append(title);
      svg.append(group);
    });
  }
  installSvgPanZoom(svg, {
    x: 0, y: 0, width: stage.width * size, height: stage.height * size,
  });
  container.append(svg);
}

