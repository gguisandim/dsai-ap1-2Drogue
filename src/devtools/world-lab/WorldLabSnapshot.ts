import {
  WORLD_LAB_SNAPSHOT_SCHEMA,
  type WorldLabDiagnostic,
  type WorldLabDocument,
  type WorldLabGraphEdgeView,
  type WorldLabGraphNodeView,
  type WorldLabSnapshot,
  type WorldLabSnapshotFailureCode,
  type WorldLabSnapshotResult,
  type WorldLabStageMarker,
  type WorldLabStageValidation,
  type WorldLabStageView,
  type WorldLabValidationCheck,
  type WorldLabValidationRegion,
} from './contracts';

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function text(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function finite(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function integer(value: unknown): value is number {
  return finite(value) && Number.isInteger(value);
}

function compare(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0;
}

function diagnostic(
  code: string,
  message: string,
  path: readonly (string | number)[],
): WorldLabDiagnostic {
  return Object.freeze({
    code,
    severity: 'error',
    origin: 'snapshot',
    message,
    path: Object.freeze([...path]),
  });
}

function validNode(value: unknown): value is WorldLabGraphNodeView {
  const presentationValid = isRecord(value) && (value.presentation === undefined ||
    (isRecord(value.presentation) && text(value.presentation.id) && text(value.presentation.label) &&
      text(value.presentation.accent) && text(value.presentation.surface)));
  return presentationValid && isRecord(value) && text(value.id) && text(value.stageId) && text(value.templateId) &&
    text(value.actId) && integer(value.depth) && text(value.branchId) &&
    (value.kind === 'intermediate' || value.kind === 'milestone') && text(value.biomeId) &&
    finite(value.difficulty) && integer(value.maximumPhysicalExits) &&
    integer(value.incomingCount) && integer(value.outgoingCount) && typeof value.entry === 'boolean';
}

function validEdge(value: unknown): value is WorldLabGraphEdgeView {
  if (!isRecord(value) || !text(value.id) || !text(value.sourceNodeId) || !text(value.targetNodeId) ||
    !['forward', 'branch', 'rejoin', 'return'].includes(String(value.kind)) ||
    !text(value.exitSlotId) || !text(value.physicalExitId) ||
    !['bound', 'unavailable', 'failed'].includes(String(value.bindingStatus)) ||
    (value.stageExitId !== undefined && !text(value.stageExitId)) ||
    (value.association !== undefined && value.association !== 'manifest-exit' &&
      value.association !== 'synthetic-slot') ||
    (value.tile !== undefined && (!isRecord(value.tile) || !integer(value.tile.x) || !integer(value.tile.y)))) {
    return false;
  }
  return value.bindingStatus !== 'bound' ||
    (text(value.stageExitId) &&
      (value.association === 'manifest-exit' || value.association === 'synthetic-slot') &&
      isRecord(value.tile) && integer(value.tile.x) && integer(value.tile.y));
}

function validMarker(value: unknown): value is WorldLabStageMarker {
  return isRecord(value) && text(value.id) &&
    ['spawn', 'enemy', 'boss', 'item', 'npc', 'anchor', 'section-exit', 'physical-exit', 'decoration',
      'decoration-animation']
      .includes(String(value.kind)) && integer(value.x) && integer(value.y) && text(value.label) &&
    (value.edgeId === undefined || text(value.edgeId)) &&
    (value.physicalExitId === undefined || text(value.physicalExitId));
}

function validValidationCheck(value: unknown): value is WorldLabValidationCheck {
  return isRecord(value) && text(value.id) && text(value.code) &&
    ['PASS', 'FAIL', 'UNKNOWN'].includes(String(value.status)) &&
    typeof value.required === 'boolean' && text(value.message) &&
    (value.suggestion === undefined || text(value.suggestion)) &&
    (value.referenceId === undefined || text(value.referenceId)) &&
    (value.regionId === undefined || text(value.regionId)) &&
    (value.evidence === 'static-analysis' || value.evidence === 'phaser-runtime') &&
    (value.location === undefined || (isRecord(value.location) &&
      integer(value.location.x) && integer(value.location.y)));
}

function validValidationRegion(value: unknown): value is WorldLabValidationRegion {
  return isRecord(value) && text(value.id) && text(value.title) && text(value.role) &&
    ['PASS', 'FAIL', 'UNKNOWN'].includes(String(value.status)) &&
    typeof value.required === 'boolean' && text(value.code) && text(value.message) &&
    (value.anchor === undefined || (isRecord(value.anchor) &&
      integer(value.anchor.x) && integer(value.anchor.y)));
}

function validValidation(value: unknown): value is WorldLabStageValidation {
  return isRecord(value) && text(value.stageId) &&
    (value.seed === null || integer(value.seed)) &&
    ['PASS', 'FAIL', 'UNKNOWN'].includes(String(value.result)) &&
    (value.evidence === 'static-analysis' || value.evidence === 'phaser-runtime') &&
    Array.isArray(value.checks) && value.checks.every(validValidationCheck) &&
    Array.isArray(value.regions) && value.regions.every(validValidationRegion) &&
    isRecord(value.summary) && integer(value.summary.checks) &&
    isRecord(value.plan) &&
    (value.plan.source === 'file' || value.plan.source === 'generated' || value.plan.source === 'none') &&
    (value.plan.planId === null || text(value.plan.planId)) &&
    (value.routes === undefined || (isRecord(value.routes) && Array.isArray(value.routes.main) &&
      value.routes.main.every((point: unknown) => isRecord(point) &&
        integer(point.x) && integer(point.y)) &&
      (value.routes.branch === undefined || (Array.isArray(value.routes.branch) &&
        value.routes.branch.every((point: unknown) => isRecord(point) &&
          integer(point.x) && integer(point.y))))));
}

function validStage(value: unknown): value is WorldLabStageView {
  if (!isRecord(value) || !text(value.nodeId) || !text(value.stageId) || !text(value.title) ||
    !text(value.theme) || !integer(value.width) || !integer(value.height) ||
    !Array.isArray(value.tiles) || !Array.isArray(value.markers) ||
    !Array.isArray(value.physicalExitIds) ||
    (value.manifestRevision !== undefined && (!integer(value.manifestRevision) || value.manifestRevision < 1)) ||
    (value.themeRevision !== undefined && (!integer(value.themeRevision) || value.themeRevision < 1)) ||
    (value.validation !== undefined && !validValidation(value.validation))) return false;
  if (value.visualPresentation !== undefined && (!isRecord(value.visualPresentation) ||
    !text(value.visualPresentation.themeId) || !text(value.visualPresentation.tilesetId) ||
    !Array.isArray(value.visualPresentation.textureKeys) || !value.visualPresentation.textureKeys.every(text) ||
    !Array.isArray(value.visualPresentation.decorationIds) || !value.visualPresentation.decorationIds.every(text) ||
    !Array.isArray(value.visualPresentation.missingResourceIds) ||
      !value.visualPresentation.missingResourceIds.every(text) ||
    !Array.isArray(value.visualPresentation.diagnostics) || !value.visualPresentation.diagnostics.every(text) ||
    (value.visualPresentation.npcSprites !== undefined &&
      (!Array.isArray(value.visualPresentation.npcSprites) || !value.visualPresentation.npcSprites.every(validSprite))) ||
    (value.visualPresentation.enemySprites !== undefined &&
      (!Array.isArray(value.visualPresentation.enemySprites) || !value.visualPresentation.enemySprites.every(validSprite))) ||
    (value.visualPresentation.artAssets !== undefined &&
      (!Array.isArray(value.visualPresentation.artAssets) ||
        !value.visualPresentation.artAssets.every(validArtAsset))) ||
    (value.visualPresentation.animations !== undefined &&
      (!Array.isArray(value.visualPresentation.animations) ||
        !value.visualPresentation.animations.every(validAmbientAnimation))) ||
    (value.visualPresentation.audio !== undefined && !validVisualAudio(value.visualPresentation.audio)) ||
    (value.visualPresentation.environment !== undefined && !validVisualEnvironment(value.visualPresentation.environment)))) return false;
  const width = value.width as number;
  const height = value.height as number;
  if (height !== value.tiles.length || width < 1 || height < 1) return false;
  if (!value.tiles.every(row => Array.isArray(row) && row.length === width &&
    row.every(tile => integer(tile)))) return false;
  if (!value.markers.every(validMarker) || !value.physicalExitIds.every(text)) return false;
  return value.markers.every(marker => marker.x >= 0 && marker.y >= 0 &&
    marker.x < width && marker.y < height);
}

function validDimensions(value: unknown): boolean {
  return isRecord(value) && finite(value.width) && value.width > 0 && finite(value.height) && value.height > 0;
}

function validAmbientAnimation(value: unknown): boolean {
  return isRecord(value) && text(value.id) && text(value.decorationId) &&
    ['rotate', 'swing', 'bob', 'flicker'].includes(String(value.kind)) &&
    integer(value.periodMs) && value.periodMs > 0 && finite(value.amplitude) &&
    (value.phase === undefined || (finite(value.phase) && value.phase >= 0 && value.phase <= 1)) &&
    (value.syncGroup === undefined || text(value.syncGroup));
}

function validArtAsset(value: unknown): boolean {
  return isRecord(value) && text(value.id) &&
    ['tile', 'decoration', 'npc', 'enemy'].includes(String(value.category)) &&
    text(value.textureKey) && finite(value.scale) && value.scale > 0 && text(value.layer) &&
    ['compatible', 'review', 'incomplete'].includes(String(value.compatibility)) &&
    Array.isArray(value.warnings) && value.warnings.every(text) &&
    (value.sourceDimensions === undefined || validDimensions(value.sourceDimensions)) &&
    (value.frameDimensions === undefined || validDimensions(value.frameDimensions)) &&
    (value.visibleDimensions === undefined || validDimensions(value.visibleDimensions)) &&
    (value.renderedDimensions === undefined || validDimensions(value.renderedDimensions)) &&
    (value.anchor === undefined || (isRecord(value.anchor) && finite(value.anchor.x) && finite(value.anchor.y))) &&
    (value.collision === undefined || (isRecord(value.collision) && finite(value.collision.width) &&
      finite(value.collision.height) && finite(value.collision.offsetX) && finite(value.collision.offsetY)));
}

function validSprite(value: unknown): boolean {
  return isRecord(value) && text(value.logicalId) && text(value.spriteId) && text(value.textureKey) &&
    Array.isArray(value.animations) && value.animations.every(text);
}

function validVisualAudio(value: unknown): boolean {
  return isRecord(value) && text(value.profileId) &&
    (value.musicSoundId === undefined || text(value.musicSoundId)) &&
    (value.ambientSoundId === undefined || text(value.ambientSoundId)) &&
    isRecord(value.eventSoundIds) && Object.values(value.eventSoundIds).every(text);
}

function validVisualEnvironment(value: unknown): boolean {
  return isRecord(value) && text(value.id) && integer(value.ambientColor) && finite(value.lightIntensity) &&
    (value.fog === undefined || (isRecord(value.fog) && integer(value.fog.color) &&
      finite(value.fog.opacity) && finite(value.fog.depth)));
}

function validDiagnostic(value: unknown): value is WorldLabDiagnostic {
  return isRecord(value) && text(value.code) &&
    ['info', 'warning', 'error'].includes(String(value.severity)) &&
    ['campaign-generator', 'campaign-composer', 'stage-loader', 'physical-exit-resolver',
      'campaign-exit-binder', 'stage-catalog', 'integration', 'playtest-static',
      'playtest-runtime', 'snapshot'].includes(String(value.origin)) && text(value.message) &&
    (value.nodeId === undefined || text(value.nodeId)) &&
    (value.edgeId === undefined || text(value.edgeId)) &&
    (value.stageId === undefined || text(value.stageId)) &&
    (value.status === undefined || ['PASS', 'FAIL', 'UNKNOWN'].includes(String(value.status))) &&
    (value.evidence === undefined ||
      ['static-analysis', 'phaser-runtime'].includes(String(value.evidence))) &&
    (value.regionId === undefined || text(value.regionId)) &&
    (value.checkId === undefined || text(value.checkId)) &&
    (value.suggestion === undefined || text(value.suggestion)) &&
    (value.location === undefined || (isRecord(value.location) &&
      integer(value.location.x) && integer(value.location.y))) &&
    (value.path === undefined || (Array.isArray(value.path) &&
      value.path.every(part => typeof part === 'string' || integer(part))));
}

function cloneNode(node: WorldLabGraphNodeView): WorldLabGraphNodeView {
  return Object.freeze({
    ...node,
    ...(node.presentation ? { presentation: Object.freeze({ ...node.presentation }) } : {}),
  });
}

function cloneEdge(edge: WorldLabGraphEdgeView): WorldLabGraphEdgeView {
  return Object.freeze({ ...edge, ...(edge.tile ? { tile: Object.freeze({ ...edge.tile }) } : {}) });
}

function cloneMarker(marker: WorldLabStageMarker): WorldLabStageMarker {
  return Object.freeze({ ...marker });
}

function cloneValidationCheck(check: WorldLabValidationCheck): WorldLabValidationCheck {
  return Object.freeze({
    ...check,
    ...(check.location ? { location: Object.freeze({ ...check.location }) } : {}),
  });
}

function cloneValidationRegion(region: WorldLabValidationRegion): WorldLabValidationRegion {
  return Object.freeze({
    ...region,
    ...(region.anchor ? { anchor: Object.freeze({ ...region.anchor }) } : {}),
  });
}

function cloneValidation(validation: WorldLabStageValidation): WorldLabStageValidation {
  return Object.freeze({
    ...validation,
    checks: Object.freeze([...validation.checks]
      .sort((left, right) => compare(left.id, right.id)).map(cloneValidationCheck)),
    regions: Object.freeze([...validation.regions]
      .sort((left, right) => compare(left.id, right.id)).map(cloneValidationRegion)),
    summary: Object.freeze({ ...validation.summary }),
    plan: Object.freeze({ ...validation.plan }),
    ...(validation.routes ? { routes: Object.freeze({
      main: Object.freeze(validation.routes.main.map(point => Object.freeze({ ...point }))),
      ...(validation.routes.branch ? {
        branch: Object.freeze(validation.routes.branch.map(point => Object.freeze({ ...point }))),
      } : {}),
    }) } : {}),
  });
}

function cloneStage(stage: WorldLabStageView): WorldLabStageView {
  return Object.freeze({
    ...stage,
    tiles: Object.freeze(stage.tiles.map(row => Object.freeze([...row]))),
    ...(stage.validation ? { validation: cloneValidation(stage.validation) } : {}),
    markers: Object.freeze([...stage.markers]
      .sort((left, right) => compare(left.id, right.id) || compare(left.kind, right.kind))
      .map(cloneMarker)),
    physicalExitIds: Object.freeze([...stage.physicalExitIds].sort(compare)),
    ...(stage.visualPresentation ? { visualPresentation: Object.freeze({
      ...stage.visualPresentation,
      textureKeys: Object.freeze([...stage.visualPresentation.textureKeys].sort(compare)),
      decorationIds: Object.freeze([...stage.visualPresentation.decorationIds].sort(compare)),
      missingResourceIds: Object.freeze([...stage.visualPresentation.missingResourceIds].sort(compare)),
      diagnostics: Object.freeze([...stage.visualPresentation.diagnostics].sort(compare)),
      ...(stage.visualPresentation.npcSprites ? {
        npcSprites: Object.freeze([...stage.visualPresentation.npcSprites]
          .sort((left, right) => compare(left.logicalId, right.logicalId))
          .map(item => Object.freeze({
            ...item, animations: Object.freeze([...item.animations].sort(compare)),
          }))),
      } : {}),
      ...(stage.visualPresentation.enemySprites ? {
        enemySprites: Object.freeze([...stage.visualPresentation.enemySprites]
          .sort((left, right) => compare(left.logicalId, right.logicalId))
          .map(item => Object.freeze({
            ...item, animations: Object.freeze([...item.animations].sort(compare)),
          }))),
      } : {}),
      ...(stage.visualPresentation.artAssets ? {
        artAssets: Object.freeze(stage.visualPresentation.artAssets.map(item => Object.freeze({
          ...item,
          ...(item.sourceDimensions ? { sourceDimensions: Object.freeze({ ...item.sourceDimensions }) } : {}),
          ...(item.frameDimensions ? { frameDimensions: Object.freeze({ ...item.frameDimensions }) } : {}),
          ...(item.visibleDimensions ? { visibleDimensions: Object.freeze({ ...item.visibleDimensions }) } : {}),
          ...(item.renderedDimensions ? { renderedDimensions: Object.freeze({ ...item.renderedDimensions }) } : {}),
          ...(item.anchor ? { anchor: Object.freeze({ ...item.anchor }) } : {}),
          ...(item.collision ? { collision: Object.freeze({ ...item.collision }) } : {}),
          warnings: Object.freeze([...item.warnings]),
        }))),
      } : {}),
      ...(stage.visualPresentation.audio ? { audio: Object.freeze({
        ...stage.visualPresentation.audio,
        eventSoundIds: Object.freeze(Object.fromEntries(
          Object.entries(stage.visualPresentation.audio.eventSoundIds).sort(([left], [right]) => compare(left, right)),
        )),
      }) } : {}),
      ...(stage.visualPresentation.environment ? { environment: Object.freeze({
        ...stage.visualPresentation.environment,
        ...(stage.visualPresentation.environment.fog
          ? { fog: Object.freeze({ ...stage.visualPresentation.environment.fog }) }
          : {}),
      }) } : {}),
    }) } : {}),
  });
}

function cloneDiagnostic(value: WorldLabDiagnostic): WorldLabDiagnostic {
  return Object.freeze({
    ...value,
    ...(value.path ? { path: Object.freeze([...value.path]) } : {}),
    ...(value.location ? { location: Object.freeze({ ...value.location }) } : {}),
  });
}

export function canonicalWorldLabDocument(document: WorldLabDocument): WorldLabDocument {
  return Object.freeze({
    seed: document.seed,
    source: document.source,
    graphId: document.graphId,
    nodes: Object.freeze([...document.nodes]
      .sort((left, right) => left.depth - right.depth || compare(left.id, right.id))
      .map(cloneNode)),
    edges: Object.freeze([...document.edges].sort((left, right) => compare(left.id, right.id)).map(cloneEdge)),
    stages: Object.freeze([...document.stages]
      .sort((left, right) => compare(left.nodeId, right.nodeId)).map(cloneStage)),
    diagnostics: Object.freeze([...document.diagnostics]
      .sort((left, right) => compare(left.origin, right.origin) || compare(left.code, right.code) ||
        compare(left.nodeId ?? '', right.nodeId ?? '') || compare(left.edgeId ?? '', right.edgeId ?? '') ||
        compare(left.stageId ?? '', right.stageId ?? '') ||
        compare(left.path?.map(String).join('.') ?? '', right.path?.map(String).join('.') ?? '') ||
        compare(left.status ?? '', right.status ?? '') ||
        compare(left.checkId ?? '', right.checkId ?? '') ||
        compare(left.message, right.message))
      .map(cloneDiagnostic)),
  });
}

function failure(
  code: WorldLabSnapshotFailureCode,
  diagnostics: readonly WorldLabDiagnostic[],
): WorldLabSnapshotResult {
  return Object.freeze({
    ok: false as const,
    error: Object.freeze({ code, diagnostics: Object.freeze([...diagnostics]) }),
  });
}

function duplicate(values: readonly string[]): boolean {
  return new Set(values).size !== values.length;
}

export class WorldLabSnapshotCodec {
  public export(document: WorldLabDocument): string {
    const snapshot: WorldLabSnapshot = Object.freeze({
      schema: WORLD_LAB_SNAPSHOT_SCHEMA,
      document: canonicalWorldLabDocument(document),
    });
    return `${JSON.stringify(snapshot, null, 2)}\n`;
  }

  public import(serialized: string): WorldLabSnapshotResult {
    let parsed: unknown;
    try {
      parsed = JSON.parse(serialized);
    } catch {
      return failure('invalid-json', [diagnostic(
        'world-lab.snapshot.invalid-json', 'Snapshot is not valid JSON.', ['snapshot'],
      )]);
    }
    if (!isRecord(parsed) || parsed.schema !== WORLD_LAB_SNAPSHOT_SCHEMA) {
      return failure('unsupported-version', [diagnostic(
        'world-lab.snapshot.unsupported-version', 'Snapshot schema is not supported.', ['schema'],
      )]);
    }
    const value = parsed.document;
    if (!isRecord(value) || !text(value.seed) ||
      (value.source !== 'fixture-real-headless-pipeline' && value.source !== 'snapshot') ||
      !text(value.graphId) || !Array.isArray(value.nodes) || !value.nodes.every(validNode) ||
      !Array.isArray(value.edges) || !value.edges.every(validEdge) ||
      !Array.isArray(value.stages) || !value.stages.every(validStage) ||
      !Array.isArray(value.diagnostics) || !value.diagnostics.every(validDiagnostic)) {
      return failure('invalid-structure', [diagnostic(
        'world-lab.snapshot.invalid-structure', 'Snapshot document is structurally invalid.', ['document'],
      )]);
    }

    const document = value as unknown as WorldLabDocument;
    if (duplicate(document.nodes.map(node => node.id)) ||
      duplicate(document.edges.map(edge => edge.id)) ||
      duplicate(document.edges.map(edge => edge.physicalExitId)) ||
      duplicate(document.stages.map(stage => stage.nodeId)) ||
      document.stages.some(stage => duplicate(stage.markers.map(marker => marker.id)) ||
        duplicate(stage.physicalExitIds))) {
      return failure('duplicate-id', [diagnostic(
        'world-lab.snapshot.duplicate-id', 'Snapshot contains a duplicated stable identifier.', ['document'],
      )]);
    }
    const nodeIds = new Set(document.nodes.map(node => node.id));
    const edgeIds = new Set(document.edges.map(edge => edge.id));
    const edgeByPhysicalExit = new Map(document.edges.map(edge => [edge.physicalExitId, edge]));
    const referencesValid = document.edges.every(edge => nodeIds.has(edge.sourceNodeId) &&
      (edge.targetNodeId === 'campaign.complete' || nodeIds.has(edge.targetNodeId))) &&
      document.stages.every(stage => {
        const node = document.nodes.find(candidate => candidate.id === stage.nodeId);
        return Boolean(node && node.stageId === stage.stageId && stage.markers.every(marker => {
          if (marker.edgeId && !edgeIds.has(marker.edgeId)) return false;
          if (!marker.physicalExitId) return true;
          const edge = edgeByPhysicalExit.get(marker.physicalExitId);
          return Boolean(edge && edge.id === marker.edgeId && edge.sourceNodeId === stage.nodeId &&
            stage.physicalExitIds.includes(marker.physicalExitId));
        }));
      }) && document.diagnostics.every(item =>
        (!item.nodeId || nodeIds.has(item.nodeId)) && (!item.edgeId || edgeIds.has(item.edgeId)));
    if (!referencesValid) {
      return failure('invalid-reference', [diagnostic(
        'world-lab.snapshot.invalid-reference', 'Snapshot contains an unknown node or edge reference.',
        ['document'],
      )]);
    }

    return Object.freeze({
      ok: true as const,
      value: Object.freeze({
        schema: WORLD_LAB_SNAPSHOT_SCHEMA,
        document: canonicalWorldLabDocument(document),
      }),
    });
  }
}

