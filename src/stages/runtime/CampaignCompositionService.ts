import type {
  CampaignActId,
  CampaignCompositionActRule,
  CampaignCompositionAssignment,
  CampaignCompositionCatalog,
  CampaignCompositionDiagnostic,
  CampaignCompositionDiagnosticCode,
  CampaignCompositionFailureCode,
  CampaignCompositionIdentityVersion,
  CampaignCompositionMilestoneRequirement,
  CampaignCompositionPolicyId,
  CampaignCompositionRequest,
  CampaignCompositionResult,
  CampaignCompositionSnapshot,
  CampaignCompositionSnapshotAnalysis,
  CampaignCompositionValue,
  CampaignNodeKind,
  StageCatalogEntry,
} from '../contracts';
import {
  BRANCHING_NINE_COMPOSITION_POLICY_ID,
  CAMPAIGN_COMPOSITION_IDENTITY_VERSION,
  CAMPAIGN_COMPOSITION_LEGACY_IDENTITY_VERSION,
  CAMPAIGN_COMPOSITION_SNAPSHOT_SCHEMA,
  CAMPAIGN_COMPOSITION_V2_IDENTITY_PREFIX,
  FIXED_NINE_COMPOSITION_POLICY_ID,
} from '../contracts';
import { CampaignCompositionGraphAdapter } from './CampaignCompositionGraphAdapter';

const CAMPAIGN_COMPLETE = 'campaign.complete';

interface CompositionSlot {
  readonly slotId: string;
  readonly actId: CampaignActId;
  readonly depth: number;
  readonly kind: CampaignNodeKind;
  readonly requiredBeatId?: string;
}

type FitFailure =
  | 'destination' | 'manual' | 'entry' | 'milestone' | 'act'
  | 'difficulty' | 'place' | 'capacity' | 'narrative' | 'repeat';

interface FitFailureMapping {
  readonly code: CampaignCompositionFailureCode;
  readonly diagnosticCode: CampaignCompositionDiagnosticCode;
  readonly message: string;
}

const FIT_FAILURE_MAPPING: Readonly<Record<FitFailure, FitFailureMapping>> = Object.freeze({
  destination: {
    code: 'destination-incompatible',
    diagnosticCode: 'composition.destination.incompatible',
    message: 'Declared stage exits contradict the composed successor.',
  },
  manual: {
    code: 'composition-impossible',
    diagnosticCode: 'composition.assignment.impossible',
    message: 'Manual selection does not satisfy the slot constraints.',
  },
  entry: {
    code: 'composition-impossible',
    diagnosticCode: 'composition.assignment.impossible',
    message: 'Entry stage does not match the requested entry.',
  },
  milestone: {
    code: 'milestone-unavailable',
    diagnosticCode: 'composition.milestone.unavailable',
    message: 'Stage cannot occupy this milestone slot.',
  },
  act: {
    code: 'act-incompatible',
    diagnosticCode: 'composition.act.incompatible',
    message: 'Stage does not allow the slot act.',
  },
  difficulty: {
    code: 'difficulty-incompatible',
    diagnosticCode: 'composition.difficulty.incompatible',
    message: 'Stage does not support the slot difficulty.',
  },
  place: {
    code: 'composition-impossible',
    diagnosticCode: 'composition.assignment.impossible',
    message: 'Stage does not satisfy the region or biome restriction.',
  },
  capacity: {
    code: 'exit-capacity-insufficient',
    diagnosticCode: 'composition.exit-capacity.insufficient',
    message: 'Stage does not provide the required physical exit capacity.',
  },
  narrative: {
    code: 'narrative-dependency-impossible',
    diagnosticCode: 'composition.narrative-dependency.impossible',
    message: 'Stage narrative dependencies are not satisfied at this position.',
  },
  repeat: {
    code: 'composition-impossible',
    diagnosticCode: 'composition.assignment.impossible',
    message: 'Stage repetition is not allowed by the current policy.',
  },
});

export const FIXED_NINE_COMPOSITION_SLOTS: readonly CompositionSlot[] = Object.freeze([
  Object.freeze({ slotId: 'act-1.entry', actId: 'act-1', depth: 0, kind: 'intermediate' }),
  Object.freeze({ slotId: 'act-1.intermediate', actId: 'act-1', depth: 1, kind: 'intermediate' }),
  Object.freeze({
    slotId: 'act-1.milestone', actId: 'act-1', depth: 2, kind: 'milestone',
    requiredBeatId: 'beat.act-1',
  }),
  Object.freeze({ slotId: 'act-2.intermediate', actId: 'act-2', depth: 3, kind: 'intermediate' }),
  Object.freeze({ slotId: 'act-2.rejoin', actId: 'act-2', depth: 4, kind: 'intermediate' }),
  Object.freeze({
    slotId: 'act-2.milestone', actId: 'act-2', depth: 5, kind: 'milestone',
    requiredBeatId: 'beat.act-2',
  }),
  Object.freeze({ slotId: 'act-3.intermediate', actId: 'act-3', depth: 6, kind: 'intermediate' }),
  Object.freeze({ slotId: 'act-3.rejoin', actId: 'act-3', depth: 7, kind: 'intermediate' }),
  Object.freeze({
    slotId: 'act-3.milestone', actId: 'act-3', depth: 8, kind: 'milestone',
    requiredBeatId: 'beat.act-3',
  }),
]);

export const BRANCHING_NINE_COMPOSITION_SLOTS: readonly CompositionSlot[] = Object.freeze([
  Object.freeze({ slotId: 'act-1.entry', actId: 'act-1', depth: 0, kind: 'intermediate' }),
  Object.freeze({ slotId: 'act-1.intermediate-a', actId: 'act-1', depth: 1, kind: 'intermediate' }),
  Object.freeze({ slotId: 'act-1.intermediate-b', actId: 'act-1', depth: 1, kind: 'intermediate' }),
  Object.freeze({
    slotId: 'act-1.milestone', actId: 'act-1', depth: 2, kind: 'milestone',
    requiredBeatId: 'beat.act-1',
  }),
  Object.freeze({ slotId: 'act-2.intermediate', actId: 'act-2', depth: 3, kind: 'intermediate' }),
  Object.freeze({ slotId: 'act-2.rejoin', actId: 'act-2', depth: 4, kind: 'intermediate' }),
  Object.freeze({
    slotId: 'act-2.milestone', actId: 'act-2', depth: 5, kind: 'milestone',
    requiredBeatId: 'beat.act-2',
  }),
  Object.freeze({ slotId: 'act-3.intermediate', actId: 'act-3', depth: 6, kind: 'intermediate' }),
  Object.freeze({ slotId: 'act-3.rejoin', actId: 'act-3', depth: 7, kind: 'intermediate' }),
  Object.freeze({
    slotId: 'act-3.milestone', actId: 'act-3', depth: 8, kind: 'milestone',
    requiredBeatId: 'beat.act-3',
  }),
]);

function slotsFor(policyId: CampaignCompositionRequest['policyId']): readonly CompositionSlot[] {
  return policyId === BRANCHING_NINE_COMPOSITION_POLICY_ID
    ? BRANCHING_NINE_COMPOSITION_SLOTS
    : FIXED_NINE_COMPOSITION_SLOTS;
}

function isSupportedPolicy(value: unknown): value is CampaignCompositionRequest['policyId'] {
  return value === FIXED_NINE_COMPOSITION_POLICY_ID || value === BRANCHING_NINE_COMPOSITION_POLICY_ID;
}

function assignmentCountFor(policyId: CampaignCompositionRequest['policyId']): number {
  return slotsFor(policyId).length;
}

const STABLE_ID = /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/;

function compare(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function stableId(value: unknown): value is string {
  return typeof value === 'string' && STABLE_ID.test(value) && value === value.trim();
}

function positiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function sortedUnique(values: readonly string[] | undefined): readonly string[] {
  return Object.freeze([...new Set(values ?? [])].sort(compare));
}

function hashParts(...parts: readonly (string | number)[]): number {
  const text = parts.map(part => `${String(part).length}:${String(part)}`).join('|');
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function hashHex(...parts: readonly (string | number)[]): string {
  return hashParts(...parts).toString(16).padStart(8, '0');
}

/**
 * Two independent 32-bit accumulators widen the persisted composition identity
 * to 64 bits without introducing a cryptographic dependency.
 */
function hashHex64(...parts: readonly (string | number)[]): string {
  const text = parts.map(part => `${String(part).length}:${String(part)}`).join('|');
  let fnv = 2166136261;
  let djb = 5381;
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    fnv = Math.imul(fnv ^ code, 16777619) >>> 0;
    djb = (Math.imul(djb, 33) + code) >>> 0;
  }
  return `${fnv.toString(16).padStart(8, '0')}${djb.toString(16).padStart(8, '0')}`;
}

function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  if (isRecord(value)) return `{${Object.keys(value).sort(compare)
    .map(key => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(',')}}`;
  return JSON.stringify(value);
}

function freezeDeep<T>(value: T): T {
  if (Array.isArray(value)) return Object.freeze(value.map(freezeDeep)) as T;
  if (value && typeof value === 'object') {
    return Object.freeze(Object.fromEntries(Object.entries(value as Record<string, unknown>)
      .sort(([left], [right]) => compare(left, right))
      .map(([key, item]) => [key, freezeDeep(item)]))) as T;
  }
  return value;
}

function diagnosticKey(value: CampaignCompositionDiagnostic): string {
  return `${value.path.map(String).join('.')}|${value.code}|${value.stageId ?? ''}|${value.slotId ?? ''}`;
}

function diagnostics(values: readonly CampaignCompositionDiagnostic[]): readonly CampaignCompositionDiagnostic[] {
  return Object.freeze([...values].sort((left, right) => compare(diagnosticKey(left), diagnosticKey(right)))
    .map(value => Object.freeze({ ...value, path: Object.freeze([...value.path]) })));
}

function issue(
  code: CampaignCompositionDiagnosticCode,
  message: string,
  path: readonly (string | number)[],
  options: Partial<Pick<CampaignCompositionDiagnostic, 'severity' | 'stageId' | 'slotId' | 'referenceId'>> = {},
): CampaignCompositionDiagnostic {
  return {
    code,
    severity: options.severity ?? 'error',
    message,
    path,
    ...(options.stageId ? { stageId: options.stageId } : {}),
    ...(options.slotId ? { slotId: options.slotId } : {}),
    ...(options.referenceId ? { referenceId: options.referenceId } : {}),
  };
}

function failure(
  code: CampaignCompositionFailureCode,
  values: readonly CampaignCompositionDiagnostic[],
): CampaignCompositionResult {
  return Object.freeze({
    ok: false as const,
    error: Object.freeze({ code, diagnostics: diagnostics(values) }),
  });
}

function intersects(values: readonly string[], allowed: readonly string[] | undefined): boolean {
  return allowed === undefined || values.some(value => allowed.includes(value));
}

/**
 * A definition without declared exits uses synthetic slots and is placement
 * agnostic. Otherwise the position's successor must be one of the destinations
 * its manifest declares. `targetStageId` names a stage definition (or
 * `campaign.complete`), never a node id or a stage instance id.
 */
function destinationCompatible(entry: StageCatalogEntry, successorStageId: string): boolean {
  return entry.exits.length === 0 ||
    entry.exits.some(exit => exit.targetStageId === successorStageId);
}

function declaredExitsMatch(
  assignment: CampaignCompositionAssignment,
  entry: StageCatalogEntry,
): boolean {
  if (assignment.declaredExits.length > entry.exits.length) return false;
  return assignment.declaredExits.every(exit =>
    entry.exits.some(current => current.id === exit.id &&
      current.targetStageId === exit.targetStageId));
}

function combinedAllowed(
  globalValues: readonly string[] | undefined,
  localValues: readonly string[] | undefined,
): readonly string[] | undefined {
  const global = sortedUnique(globalValues);
  const local = sortedUnique(localValues);
  if (global.length === 0 && local.length === 0) return undefined;
  if (global.length === 0) return local;
  if (local.length === 0) return global;
  return Object.freeze(global.filter(value => local.includes(value)));
}

function selectValue(
  values: readonly string[],
  allowed: readonly string[] | undefined,
  salt: string,
): string | undefined {
  const filtered = [...values].filter(value => allowed === undefined || allowed.includes(value)).sort(compare);
  return filtered.length > 0 ? filtered[hashParts(salt) % filtered.length] : undefined;
}

function actRule(request: CampaignCompositionRequest, actId: CampaignActId): CampaignCompositionActRule {
  return request.acts.find(rule => rule.actId === actId) as CampaignCompositionActRule;
}

function milestone(
  request: CampaignCompositionRequest,
  slotId: string,
): CampaignCompositionMilestoneRequirement | undefined {
  return request.mandatoryMilestones.find(value => value.slotId === slotId);
}

function candidateDigest(entries: readonly StageCatalogEntry[]): string {
  return `catalog.${hashHex('catalog', canonicalJson(entries.map(entry => ({
    stageId: entry.stageId,
    chapterId: entry.chapterId,
    manifestRevision: entry.manifestRevision,
    chapterRevision: entry.chapterRevision,
    eligibility: entry.eligibility,
    role: entry.role,
  }))))}`;
}

function assignmentIdentityInput(assignments: readonly Omit<CampaignCompositionAssignment, 'stageInstanceId'>[]): string {
  return canonicalJson(assignments.map(value => ({
    slotId: value.slotId,
    stageId: value.stageId,
    manifestRevision: value.manifestRevision,
    chapterRevision: value.chapterRevision,
  })));
}

/**
 * Version 2 material binds the identity to the topology policy and to the
 * structural position of every assignment. Assignments are ordered by slot id,
 * so the identity never depends on catalog registration order.
 */
function assignmentIdentityInputV2(
  assignments: readonly Omit<CampaignCompositionAssignment, 'stageInstanceId'>[],
): string {
  return canonicalJson([...assignments]
    .sort((left, right) => compare(left.slotId, right.slotId))
    .map(value => ({
      slotId: value.slotId,
      actId: value.actId,
      depth: value.depth,
      kind: value.kind,
      stageId: value.stageId,
      manifestRevision: value.manifestRevision,
      chapterRevision: value.chapterRevision,
    })));
}

export interface CampaignCompositionIdentityParts {
  readonly policyId: CampaignCompositionPolicyId;
  readonly policyVersion: number;
  readonly seed: string;
  readonly campaignId: string;
  readonly runId: string;
  readonly desiredStageCount: number;
  readonly assignments: readonly Omit<CampaignCompositionAssignment, 'stageInstanceId'>[];
}

/** Recognises a persisted identity by its explicit version prefix. */
export function campaignCompositionIdentityVersion(
  compositionId: string,
): CampaignCompositionIdentityVersion | undefined {
  if (/^composition\.v2\.[0-9a-f]{16}$/.test(compositionId)) {
    return CAMPAIGN_COMPOSITION_IDENTITY_VERSION;
  }
  if (/^composition\.[0-9a-f]{8}$/.test(compositionId)) {
    return CAMPAIGN_COMPOSITION_LEGACY_IDENTITY_VERSION;
  }
  return undefined;
}

/**
 * Deterministic identity for a composition. Version 1 is byte-for-byte the
 * historical algorithm; version 2 widens the digest and binds topology.
 */
export function computeCampaignCompositionId(
  version: CampaignCompositionIdentityVersion,
  parts: CampaignCompositionIdentityParts,
): string {
  if (version === CAMPAIGN_COMPOSITION_LEGACY_IDENTITY_VERSION) {
    return `composition.${hashHex(
      parts.policyId,
      parts.seed,
      parts.campaignId,
      parts.runId,
      assignmentIdentityInput(parts.assignments),
    )}`;
  }
  return `${CAMPAIGN_COMPOSITION_V2_IDENTITY_PREFIX}${hashHex64(
    'composition.identity.v2',
    parts.policyId,
    parts.policyVersion,
    parts.seed,
    parts.campaignId,
    parts.runId,
    parts.desiredStageCount,
    assignmentIdentityInputV2(parts.assignments),
  )}`;
}

function stageInstanceIdFor(compositionId: string, slotId: string): string {
  return `instance.${compositionId}.${slotId}`;
}

function graphMatches(snapshot: CampaignCompositionSnapshot, graph: CampaignCompositionValue['graph']): boolean {
  if (graph.nodes.length !== snapshot.assignments.length) return false;
  return snapshot.assignments.every(assignment => graph.nodes.some(node =>
    node.slotId === assignment.slotId &&
    node.stageId === assignment.stageId &&
    node.actId === assignment.actId &&
    node.depth === assignment.depth));
}

function graphDestinationDiagnostics(
  snapshot: CampaignCompositionSnapshot,
  graph: CampaignCompositionValue['graph'],
): readonly CampaignCompositionDiagnostic[] {
  const bySlot = new Map(snapshot.assignments.map(item => [item.slotId, item]));
  const byNode = new Map(graph.nodes.map(node => [node.id, node]));
  const values: CampaignCompositionDiagnostic[] = [];
  for (const node of graph.nodes) {
    const assignment = bySlot.get(node.slotId);
    if (!assignment) continue;
    const outgoing = graph.edges.filter(edge => edge.sourceNodeId === node.id);
    const targets = outgoing.map(edge => edge.targetNodeId === CAMPAIGN_COMPLETE
      ? CAMPAIGN_COMPLETE
      : byNode.get(edge.targetNodeId)?.stageId).filter((value): value is string => !!value);
    if (new Set(targets).size !== targets.length) values.push(issue(
      'composition.destination.incompatible',
      'One source cannot identify two graph edges by the same targetStageId.',
      ['graph', 'edges'], { stageId: node.stageId, slotId: node.slotId },
    ));
    if (assignment.declaredExits.length === 0) continue;
    for (const target of targets) {
      if (!assignment.declaredExits.some(exit => exit.targetStageId === target)) values.push(issue(
        'composition.destination.incompatible',
        `Stage ${assignment.stageId} does not declare an exit to ${target}.`,
        ['assignments', assignment.slotId, 'declaredExits'],
        { stageId: assignment.stageId, slotId: assignment.slotId, referenceId: target },
      ));
    }
  }
  return diagnostics(values);
}

function requestDiagnostics(request: CampaignCompositionRequest): readonly CampaignCompositionDiagnostic[] {
  const values: CampaignCompositionDiagnostic[] = [];
  if (!isRecord(request)) return [issue(
    'composition.request.invalid', 'Composition request must be an object.', [],
  )];
  if (!isSupportedPolicy(request.policyId)) values.push(issue(
    'composition.policy.unsupported', `Unsupported composition policy: ${String(request.policyId)}.`,
    ['policyId'], { referenceId: String(request.policyId) },
  ));
  if (!stableId(request.campaignId)) values.push(issue(
    'composition.request.invalid', 'campaignId must be a stable ID.', ['campaignId'],
  ));
  if (!stableId(request.runId)) values.push(issue(
    'composition.request.invalid', 'runId must be a stable ID.', ['runId'],
  ));
  if (!positiveInteger(request.campaignRevision)) values.push(issue(
    'composition.request.invalid', 'campaignRevision must be a positive integer.', ['campaignRevision'],
  ));
  if (!((typeof request.seed === 'string' && request.seed.trim().length > 0) ||
    (typeof request.seed === 'number' && Number.isFinite(request.seed)))) values.push(issue(
    'composition.request.invalid', 'seed must be a non-empty string or finite number.', ['seed'],
  ));
  if (!positiveInteger(request.desiredStageCount)) values.push(issue(
    'composition.quantity.invalid', 'desiredStageCount must be a positive integer.', ['desiredStageCount'],
  ));
  if (request.desiredStageCount !== 9) values.push(issue(
    'composition.topology.incompatible',
    `Policy ${String(request.policyId)} supports exactly nine selected definitions.`,
    ['desiredStageCount'],
  ));
  if (request.repetitionPolicy !== 'forbid' && request.repetitionPolicy !== 'allow-repeatable') {
    values.push(issue('composition.request.invalid', 'repetitionPolicy is invalid.', ['repetitionPolicy']));
  }
  if (!Array.isArray(request.acts)) values.push(issue(
    'composition.request.invalid', 'acts must be an array.', ['acts'],
  ));
  else {
    const expected = ['act-1', 'act-2', 'act-3'];
    const ids = request.acts.map(value => value.actId);
    if (ids.length !== 3 || new Set(ids).size !== 3 || !expected.every(id => ids.includes(id))) {
      values.push(issue('composition.topology.incompatible',
        'Fixed-nine policy requires exactly act-1, act-2 and act-3.', ['acts']));
    }
    request.acts.forEach((value, index) => {
      const expectedStageCount = request.policyId === BRANCHING_NINE_COMPOSITION_POLICY_ID &&
        value.actId === 'act-1' ? 4 : 3;
      if (value.stageCount !== expectedStageCount) values.push(issue(
        'composition.topology.incompatible',
        `Act ${value.actId} must contain ${expectedStageCount} stage instances for this policy.`,
        ['acts', index, 'stageCount'], { referenceId: value.actId },
      ));
      if (!isRecord(value.difficulty) || !Number.isFinite(value.difficulty.minimum) ||
        !Number.isFinite(value.difficulty.maximum) || value.difficulty.minimum < 1 ||
        value.difficulty.maximum < value.difficulty.minimum) values.push(issue(
        'composition.request.invalid', 'Act difficulty range is invalid.', ['acts', index, 'difficulty'],
      ));
    });
  }
  const slots = isSupportedPolicy(request.policyId) ? slotsFor(request.policyId) : FIXED_NINE_COMPOSITION_SLOTS;
  const milestoneSlots = slots.filter(slot => slot.kind === 'milestone');
  if (!Array.isArray(request.mandatoryMilestones) || request.mandatoryMilestones.length !== 3 ||
    new Set(request.mandatoryMilestones.map(value => value.slotId)).size !== 3 ||
    !milestoneSlots.every(slot => request.mandatoryMilestones.some(value =>
      value.slotId === slot.slotId && !!slot.requiredBeatId && value.requiredBeatIds.includes(slot.requiredBeatId)))) {
    values.push(issue('composition.topology.incompatible',
      'Fixed-nine policy requires one milestone per act with its canonical beat.',
      ['mandatoryMilestones']));
  }
  const validateIds = (items: readonly string[] | undefined, path: string): void => {
    if (items !== undefined && (!Array.isArray(items) || items.some(item => !stableId(item)) ||
      new Set(items).size !== items.length)) values.push(issue(
      'composition.request.invalid', `${path} must contain unique stable IDs.`, [path],
    ));
  };
  validateIds(request.candidateStageIds, 'candidateStageIds');
  validateIds(request.requiredStageIds, 'requiredStageIds');
  validateIds(request.allowedRegionIds, 'allowedRegionIds');
  validateIds(request.allowedBiomeIds, 'allowedBiomeIds');
  if (request.manualAssignments !== undefined) {
    if (!Array.isArray(request.manualAssignments)) values.push(issue(
      'composition.manual-selection.invalid', 'manualAssignments must be an array.', ['manualAssignments'],
    ));
    else {
      const slotIds = new Set<string>();
      const stageIds = new Set<string>();
      let entriesValid = true;
      request.manualAssignments.forEach((selection, index) => {
        if (!isRecord(selection) || !stableId(selection.slotId) || !stableId(selection.stageId)) {
          entriesValid = false;
          values.push(issue('composition.manual-selection.invalid',
            'Manual selection needs a stable slotId and stageId.', ['manualAssignments', index]));
          return;
        }
        if (!slots.some(slot => slot.slotId === selection.slotId)) {
          entriesValid = false;
          values.push(issue('composition.manual-selection.invalid',
            `Unknown composition slot: ${selection.slotId}.`, ['manualAssignments', index, 'slotId'],
            { slotId: selection.slotId, stageId: selection.stageId }));
        } else if (slotIds.has(selection.slotId)) {
          entriesValid = false;
          values.push(issue('composition.manual-selection.invalid',
            `Manual selection repeats slot ${selection.slotId}.`, ['manualAssignments', index, 'slotId'],
            { slotId: selection.slotId, stageId: selection.stageId }));
        }
        if (request.repetitionPolicy === 'forbid' && stageIds.has(selection.stageId)) {
          entriesValid = false;
          values.push(issue('composition.manual-selection.invalid',
            `Manual selection repeats stage ${selection.stageId} while repetition is forbidden.`,
            ['manualAssignments', index, 'stageId'],
            { slotId: selection.slotId, stageId: selection.stageId }));
        }
        slotIds.add(selection.slotId);
        stageIds.add(selection.stageId);
      });
      const missing = slots.filter(slot => !slotIds.has(slot.slotId));
      if (entriesValid && (missing.length > 0 ||
        request.manualAssignments.length !== slots.length)) values.push(issue(
        'composition.manual-selection.invalid',
        `Manual selection must fill exactly the ${slots.length} canonical instance slots.`,
        ['manualAssignments'],
        { referenceId: missing[0]?.slotId },
      ));
    }
  }
  if (!isRecord(request.context) || !isRecord(request.context.flags) ||
    !Array.isArray(request.context.completedEventIds) || !Array.isArray(request.context.revealedBeatIds)) {
    values.push(issue('composition.request.invalid', 'context is invalid.', ['context']));
  }
  return diagnostics(values);
}

export function validateCampaignCompositionSnapshot(
  value: unknown,
): readonly CampaignCompositionDiagnostic[] {
  const values: CampaignCompositionDiagnostic[] = [];
  if (!isRecord(value) || value.schema !== CAMPAIGN_COMPOSITION_SNAPSHOT_SCHEMA || value.version !== 1) {
    return diagnostics([issue('composition.snapshot.invalid',
      'Composition snapshot must use the supported schema and version.', ['composition'])]);
  }
  if (!isSupportedPolicy(value.policyId) || value.policyVersion !== 1 ||
    !stableId(value.compositionId) || !stableId(value.catalogDigest) ||
    !stableId(value.campaignId) || !stableId(value.runId) || !positiveInteger(value.campaignRevision) ||
    typeof value.seed !== 'string' || value.seed.length === 0 || value.desiredStageCount !== 9 ||
    !Array.isArray(value.assignments) ||
    value.assignments.length !== assignmentCountFor(value.policyId)) {
    values.push(issue('composition.snapshot.invalid',
      'Composition snapshot header or assignment count is invalid.', ['composition']));
    return diagnostics(values);
  }
  const identityVersion = campaignCompositionIdentityVersion(value.compositionId as string);
  if (value.identityVersion !== undefined &&
    value.identityVersion !== CAMPAIGN_COMPOSITION_LEGACY_IDENTITY_VERSION &&
    value.identityVersion !== CAMPAIGN_COMPOSITION_IDENTITY_VERSION) {
    values.push(issue('composition.snapshot.invalid',
      'Composition identityVersion must be 1 or 2.', ['composition', 'identityVersion']));
  }
  if (identityVersion === undefined) {
    values.push(issue('composition.identity.unsupported',
      `Composition identity prefix is not supported: ${String(value.compositionId)}.`,
      ['composition', 'compositionId'], { referenceId: String(value.compositionId) }));
  } else if (value.identityVersion !== undefined && value.identityVersion !== identityVersion) {
    values.push(issue('composition.identity.version-mismatch',
      'Declared identityVersion contradicts the compositionId prefix.',
      ['composition', 'identityVersion'], { referenceId: String(value.compositionId) }));
  }
  if (!Array.isArray(value.acts) || value.acts.length !== 3 ||
    !Array.isArray(value.mandatoryMilestones) || value.mandatoryMilestones.length !== 3 ||
    !Array.isArray(value.requiredStageIds) || !Array.isArray(value.allowedRegionIds) ||
    !Array.isArray(value.allowedBiomeIds) || !isRecord(value.minimumPhysicalExitsBySlot) ||
    !isRecord(value.context) || !isRecord(value.context.flags) ||
    !Array.isArray(value.context.completedEventIds) || !Array.isArray(value.context.revealedBeatIds) ||
    (value.repetitionPolicy !== 'forbid' && value.repetitionPolicy !== 'allow-repeatable')) {
    values.push(issue('composition.snapshot.invalid',
      'Composition snapshot constraints or narrative context are invalid.', ['composition']));
    return diagnostics(values);
  }
  const slotIds = new Set<string>();
  const instanceIds = new Set<string>();
  const expectedSlots = slotsFor(value.policyId);
  value.assignments.forEach((raw, index) => {
    if (!isRecord(raw) || !stableId(raw.slotId) || !stableId(raw.stageId) ||
      !stableId(raw.chapterId) || !stableId(raw.stageInstanceId) ||
      !positiveInteger(raw.manifestRevision) || !positiveInteger(raw.chapterRevision) ||
      typeof raw.depth !== 'number' || !Number.isInteger(raw.depth) ||
      !stableId(raw.regionId) || !stableId(raw.biomeId) ||
      (raw.maximumPhysicalExits !== 1 && raw.maximumPhysicalExits !== 2 && raw.maximumPhysicalExits !== 3) ||
      !Array.isArray(raw.requiredEventIds) || !raw.requiredEventIds.every(stableId) ||
      !Array.isArray(raw.requiredBeatIds) || !raw.requiredBeatIds.every(stableId) ||
      !Array.isArray(raw.providesBeatIds) || !raw.providesBeatIds.every(stableId) ||
      !Array.isArray(raw.declaredExits) || !raw.declaredExits.every((item: unknown) =>
        isRecord(item) && stableId(item.id) &&
        (item.targetStageId === CAMPAIGN_COMPLETE || stableId(item.targetStageId))) ||
      new Set(raw.declaredExits.map((item: { readonly id: string }) => item.id)).size !==
        raw.declaredExits.length) {
      values.push(issue('composition.snapshot.invalid', 'Composition assignment is invalid.',
        ['composition', 'assignments', index]));
      return;
    }
    if (slotIds.has(raw.slotId) || instanceIds.has(raw.stageInstanceId)) values.push(issue(
      'composition.snapshot.invalid', 'Composition assignment identities must be unique.',
      ['composition', 'assignments', index], { stageId: raw.stageId, slotId: raw.slotId },
    ));
    slotIds.add(raw.slotId);
    instanceIds.add(raw.stageInstanceId);
    const slot = expectedSlots.find(item => item.slotId === raw.slotId);
    if (!slot || raw.actId !== slot.actId || raw.depth !== slot.depth || raw.kind !== slot.kind ||
      raw.stageInstanceId !== stageInstanceIdFor(value.compositionId as string, raw.slotId)) values.push(issue(
      'composition.snapshot.invalid', 'Assignment does not match the persisted topology policy.',
      ['composition', 'assignments', index], { stageId: raw.stageId, slotId: raw.slotId },
    ));
  });
  if (values.length === 0) {
    const persistedAssignments = value.assignments as unknown as readonly CampaignCompositionAssignment[];
    const distinctDefinitions = new Set(persistedAssignments.map(item => item.stageId));
    if (distinctDefinitions.size !== 9 ||
      (value.policyId === FIXED_NINE_COMPOSITION_POLICY_ID && persistedAssignments.length !== 9)) {
      values.push(issue('composition.snapshot.invalid',
        'Composition must preserve exactly nine selected stage definitions.',
        ['composition', 'assignments']));
    }
    if (value.policyId === BRANCHING_NINE_COMPOSITION_POLICY_ID) {
      const repeated = persistedAssignments.filter((assignment, index, all) =>
        all.findIndex(item => item.stageId === assignment.stageId) !== index);
      if (repeated.length !== 1 || repeated[0].revisit !== 'repeatable') values.push(issue(
        'composition.snapshot.invalid',
        'Branching policy requires exactly one repeated, repeatable stage definition.',
        ['composition', 'assignments'], { stageId: repeated[0]?.stageId },
      ));
      const alternatives = persistedAssignments.filter(item => item.depth === 1);
      if (alternatives.length !== 2 || alternatives.every(item => item.revisit === 'forbidden')) {
        values.push(issue('composition.snapshot.invalid',
          'Branching policy requires at least one revisitable act-1 alternative.',
          ['composition', 'assignments']));
      }
    }
    if (identityVersion !== undefined) {
      const expectedId = computeCampaignCompositionId(identityVersion, {
        policyId: value.policyId as CampaignCompositionPolicyId,
        policyVersion: value.policyVersion as number,
        seed: value.seed as string,
        campaignId: value.campaignId as string,
        runId: value.runId as string,
        desiredStageCount: value.desiredStageCount as number,
        assignments: persistedAssignments
          .map(({ stageInstanceId: _ignored, ...assignment }) => assignment),
      });
      if (value.compositionId !== expectedId) values.push(issue(
        'composition.identity.mismatch',
        'Composition identity does not match its persisted material.',
        ['composition', 'compositionId'], { referenceId: String(value.compositionId) },
      ));
    }
  }
  return diagnostics(values);
}

/**
 * Classifies a persisted snapshot without rewriting identifiers. Only the
 * additive `identityVersion` discriminator may be inferred in memory when a
 * valid version 2 identity omits it. Version 1 identities are read directly;
 * upgrading them to version 2 would change every persisted instance id and is
 * deliberately rejected.
 */
export function analyzeCampaignCompositionSnapshot(
  value: unknown,
): CampaignCompositionSnapshotAnalysis {
  const issues = validateCampaignCompositionSnapshot(value);
  if (issues.length > 0) {
    return Object.freeze({
      compatibility: 'incompatible' as const,
      diagnostics: issues,
    });
  }
  const raw = value as CampaignCompositionSnapshot;
  const identityVersion = campaignCompositionIdentityVersion(
    raw.compositionId,
  ) as CampaignCompositionIdentityVersion;
  if (raw.identityVersion === identityVersion) {
    return Object.freeze({
      compatibility: identityVersion === CAMPAIGN_COMPOSITION_LEGACY_IDENTITY_VERSION
        ? 'legacy-compatible' as const : 'current' as const,
      identityVersion,
      snapshot: canonicalCampaignCompositionSnapshot(raw),
      diagnostics: diagnostics([]),
    });
  }
  if (identityVersion === CAMPAIGN_COMPOSITION_LEGACY_IDENTITY_VERSION) {
    return Object.freeze({
      compatibility: 'legacy-compatible' as const,
      identityVersion,
      snapshot: canonicalCampaignCompositionSnapshot(raw),
      diagnostics: diagnostics([]),
    });
  }
  return Object.freeze({
    compatibility: 'migrated' as const,
    identityVersion,
    snapshot: canonicalCampaignCompositionSnapshot({ ...raw, identityVersion }),
    diagnostics: diagnostics([issue(
      'composition.snapshot.migrated',
      'Composition identity version was inferred from the compositionId prefix.',
      ['composition', 'identityVersion'], { severity: 'info' },
    )]),
  });
}

export function canonicalCampaignCompositionSnapshot(
  value: CampaignCompositionSnapshot,
): CampaignCompositionSnapshot {
  return freezeDeep({
    ...value,
    acts: [...value.acts].sort((left, right) => compare(left.actId, right.actId)),
    mandatoryMilestones: [...value.mandatoryMilestones]
      .sort((left, right) => compare(left.slotId, right.slotId)),
    requiredStageIds: sortedUnique(value.requiredStageIds),
    allowedRegionIds: sortedUnique(value.allowedRegionIds),
    allowedBiomeIds: sortedUnique(value.allowedBiomeIds),
    minimumPhysicalExitsBySlot: Object.fromEntries(
      Object.entries(value.minimumPhysicalExitsBySlot).sort(([left], [right]) => compare(left, right)),
    ),
    context: {
      flags: Object.fromEntries(Object.entries(value.context.flags).sort(([left], [right]) => compare(left, right))),
      completedEventIds: sortedUnique(value.context.completedEventIds),
      revealedBeatIds: sortedUnique(value.context.revealedBeatIds),
    },
    assignments: [...value.assignments]
      .sort((left, right) => left.depth - right.depth)
      .map(assignment => ({
        ...assignment,
        requiredEventIds: sortedUnique(assignment.requiredEventIds),
        requiredBeatIds: sortedUnique(assignment.requiredBeatIds),
        providesBeatIds: sortedUnique(assignment.providesBeatIds),
        declaredExits: [...assignment.declaredExits]
          .sort((left, right) => compare(left.id, right.id))
          .map(exit => ({ id: exit.id, targetStageId: exit.targetStageId })),
      })),
  });
}

export function createFixedNineCompositionRequest(
  values: Pick<CampaignCompositionRequest, 'campaignId' | 'campaignRevision' | 'runId' | 'seed'> &
    Partial<Omit<CampaignCompositionRequest, 'campaignId' | 'campaignRevision' | 'runId' | 'seed'>>,
): CampaignCompositionRequest {
  const { campaignId, campaignRevision, runId, seed, ...overrides } = values;
  return freezeDeep({
    desiredStageCount: 9,
    acts: [
      { actId: 'act-1', stageCount: 3, difficulty: { minimum: 1, maximum: 3 } },
      { actId: 'act-2', stageCount: 3, difficulty: { minimum: 4, maximum: 6 } },
      { actId: 'act-3', stageCount: 3, difficulty: { minimum: 7, maximum: 9 } },
    ],
    mandatoryMilestones: [
      { slotId: 'act-1.milestone', requiredBeatIds: ['beat.act-1'] },
      { slotId: 'act-2.milestone', requiredBeatIds: ['beat.act-2'] },
      { slotId: 'act-3.milestone', requiredBeatIds: ['beat.act-3'] },
    ],
    repetitionPolicy: 'forbid',
    context: { flags: {}, completedEventIds: [], revealedBeatIds: [] },
    ...overrides,
    policyId: FIXED_NINE_COMPOSITION_POLICY_ID,
    campaignId,
    campaignRevision,
    runId,
    seed,
  } as CampaignCompositionRequest);
}

export function createBranchingNineCompositionRequest(
  values: Pick<CampaignCompositionRequest, 'campaignId' | 'campaignRevision' | 'runId' | 'seed'> &
    Partial<Omit<CampaignCompositionRequest, 'campaignId' | 'campaignRevision' | 'runId' | 'seed'>>,
): CampaignCompositionRequest {
  const { campaignId, campaignRevision, runId, seed, ...overrides } = values;
  return freezeDeep({
    desiredStageCount: 9,
    acts: [
      { actId: 'act-1', stageCount: 4, difficulty: { minimum: 1, maximum: 3 } },
      { actId: 'act-2', stageCount: 3, difficulty: { minimum: 4, maximum: 6 } },
      { actId: 'act-3', stageCount: 3, difficulty: { minimum: 7, maximum: 9 } },
    ],
    mandatoryMilestones: [
      { slotId: 'act-1.milestone', requiredBeatIds: ['beat.act-1'] },
      { slotId: 'act-2.milestone', requiredBeatIds: ['beat.act-2'] },
      { slotId: 'act-3.milestone', requiredBeatIds: ['beat.act-3'] },
    ],
    minimumPhysicalExitsBySlot: {
      'act-1.entry': 2,
      'act-1.milestone': 2,
    },
    repetitionPolicy: 'allow-repeatable',
    context: { flags: {}, completedEventIds: [], revealedBeatIds: [] },
    ...overrides,
    policyId: BRANCHING_NINE_COMPOSITION_POLICY_ID,
    campaignId,
    campaignRevision,
    runId,
    seed,
  } as CampaignCompositionRequest);
}

/** Deterministic selector over the immutable StageCatalogService projection. */
export class CampaignCompositionService {
  public constructor(
    private readonly catalog: CampaignCompositionCatalog,
    private readonly graphAdapter = new CampaignCompositionGraphAdapter(),
  ) {}

  public compose(request: CampaignCompositionRequest): CampaignCompositionResult {
    const requestIssues = requestDiagnostics(request);
    if (requestIssues.length > 0) {
      const first = requestIssues[0].code;
      const code: CampaignCompositionFailureCode = first === 'composition.policy.unsupported'
        ? 'unsupported-policy'
        : first === 'composition.quantity.invalid' ? 'invalid-quantity'
          : first === 'composition.topology.incompatible' ? 'topology-incompatible'
            : first === 'composition.manual-selection.invalid' ? 'manual-selection-invalid'
              : 'invalid-request';
      return failure(code, requestIssues);
    }

    const slots = slotsFor(request.policyId);
    const all = [...this.catalog.list()].sort((left, right) => compare(left.stageId, right.stageId));
    const byId = new Map(all.map(entry => [entry.stageId, entry]));
    const requestedIds = sortedUnique(request.candidateStageIds);
    const unknown = requestedIds.filter(id => !byId.has(id));
    if (unknown.length > 0) return failure('stage-reference-missing', unknown.map(id => issue(
      'composition.candidate.reference-missing', `Candidate stage is absent from the catalog: ${id}.`,
      ['candidateStageIds'], { stageId: id, referenceId: id },
    )));

    const milestoneStageIds = new Set(request.mandatoryMilestones
      .map(item => item.stageId).filter((id): id is string => !!id));
    const allowList = new Set(requestedIds);
    const candidates = all.filter(entry =>
      (allowList.size === 0 || allowList.has(entry.stageId)) &&
      (entry.eligibility === 'campaign-eligible' ||
        (entry.eligibility === 'narrative-reserved' && (
          milestoneStageIds.has(entry.stageId) ||
          request.mandatoryMilestones.some(requirement => requirement.requiredBeatIds.some(
            beat => entry.providesBeatIds.includes(beat)))))));
    const manualById = new Map<string, string>((request.manualAssignments ?? [])
      .map(selection => [selection.slotId, selection.stageId]));
    for (const selection of request.manualAssignments ?? []) {
      const entry = byId.get(selection.stageId);
      if (!entry) return failure('stage-reference-missing', [issue(
        'composition.candidate.reference-missing',
        `Manual stage is absent from the catalog: ${selection.stageId}.`,
        ['manualAssignments', selection.slotId],
        { stageId: selection.stageId, slotId: selection.slotId, referenceId: selection.stageId },
      )]);
      if (!candidates.some(candidate => candidate.stageId === selection.stageId)) return failure(
        entry.eligibility === 'narrative-reserved' ? 'milestone-unavailable' : 'stage-reference-missing',
        [issue(entry.eligibility === 'narrative-reserved'
          ? 'composition.milestone.unavailable' : 'composition.candidate.ineligible',
          `Manual stage is unavailable or ineligible: ${selection.stageId}.`,
          ['manualAssignments', selection.slotId],
          { stageId: selection.stageId, slotId: selection.slotId, referenceId: selection.stageId })],
      );
    }
    const requiredStageIds = sortedUnique([
      ...(request.requiredStageIds ?? []),
      ...(request.entryStageId ? [request.entryStageId] : []),
      ...milestoneStageIds,
      ...(request.manualAssignments ?? []).map(selection => selection.stageId),
    ]);
    const missingRequired = requiredStageIds.filter(id => !candidates.some(entry => entry.stageId === id));
    if (missingRequired.length > 0) return failure(
      missingRequired.some(id => milestoneStageIds.has(id)) ? 'milestone-unavailable' : 'stage-reference-missing',
      missingRequired.map(id => issue(
        milestoneStageIds.has(id) ? 'composition.milestone.unavailable' : 'composition.candidate.ineligible',
        `Required stage is unavailable or ineligible: ${id}.`, ['requiredStageIds'],
        { stageId: id, referenceId: id },
      )),
    );
    if (candidates.length < request.desiredStageCount) {
      return failure('candidates-insufficient', [issue(
        'composition.candidates.insufficient',
        `Composition needs ${request.desiredStageCount} distinct definitions but only ${candidates.length} are eligible.`,
        ['candidateStageIds'],
      )]);
    }

    for (const slot of slots) {
      const rule = actRule(request, slot.actId);
      const milestoneRule = milestone(request, slot.slotId);
      const positioned = candidates.filter(entry =>
        (!manualById.has(slot.slotId) || entry.stageId === manualById.get(slot.slotId)) &&
        (!request.entryStageId || slot.slotId !== 'act-1.entry' || entry.stageId === request.entryStageId) &&
        (!milestoneRule?.stageId || entry.stageId === milestoneRule.stageId) &&
        (entry.eligibility !== 'narrative-reserved' ||
          (slot.kind === 'milestone' && !!milestoneRule &&
            milestoneRule.requiredBeatIds.every(id => entry.providesBeatIds.includes(id)) &&
            (!milestoneRule.stageId || milestoneRule.stageId === entry.stageId))) &&
        (entry.role !== 'milestone' || slot.kind === 'milestone'));
      if (positioned.length === 0) return failure(
        slot.kind === 'milestone' ? 'milestone-unavailable' : 'composition-impossible',
        [issue(slot.kind === 'milestone' ? 'composition.milestone.unavailable' : 'composition.assignment.impossible',
          `No candidate can occupy ${slot.slotId}.`, ['slots', slot.slotId], { slotId: slot.slotId })],
      );
      const byAct = positioned.filter(entry =>
        entry.allowedActIds.length === 0 || entry.allowedActIds.includes(slot.actId));
      if (byAct.length === 0) return failure('act-incompatible', [issue(
        'composition.act.incompatible', `No candidate supports ${slot.actId} at ${slot.slotId}.`,
        ['slots', slot.slotId], { slotId: slot.slotId, referenceId: slot.actId },
      )]);
      const difficulty = slot.depth + 1;
      const byDifficulty = byAct.filter(entry => entry.difficulty &&
        difficulty >= rule.difficulty.minimum && difficulty <= rule.difficulty.maximum &&
        difficulty >= entry.difficulty.minimum && difficulty <= entry.difficulty.maximum);
      if (byDifficulty.length === 0) return failure('difficulty-incompatible', [issue(
        'composition.difficulty.incompatible',
        `No candidate supports difficulty ${difficulty} at ${slot.slotId}.`,
        ['slots', slot.slotId], { slotId: slot.slotId },
      )]);
      const regions = combinedAllowed(request.allowedRegionIds, rule.allowedRegionIds);
      const biomes = combinedAllowed(request.allowedBiomeIds, rule.allowedBiomeIds);
      const byPlace = byDifficulty.filter(entry =>
        intersects(entry.regionIds, regions) && intersects(entry.biomeIds, biomes));
      if (byPlace.length === 0) return failure('composition-impossible', [issue(
        'composition.assignment.impossible',
        `No candidate satisfies region and biome restrictions at ${slot.slotId}.`,
        ['slots', slot.slotId], { slotId: slot.slotId },
      )]);
      const minimumExits = request.minimumPhysicalExitsBySlot?.[slot.slotId] ?? 1;
      const byCapacity = byPlace.filter(entry => entry.maximumPhysicalExits >= minimumExits);
      if (byCapacity.length === 0) return failure('exit-capacity-insufficient', [issue(
        'composition.exit-capacity.insufficient',
        `No candidate exposes ${minimumExits} physical exits for ${slot.slotId}.`,
        ['slots', slot.slotId], { slotId: slot.slotId },
      )]);
      if (!byCapacity.some(entry => entry.requiredEventIds.every(id =>
        request.context.completedEventIds.includes(id)))) return failure(
        'narrative-dependency-impossible', [issue(
          'composition.narrative-dependency.impossible',
          `No candidate has satisfiable event dependencies at ${slot.slotId}.`,
          ['slots', slot.slotId], { slotId: slot.slotId },
        )],
      );
      if (slot.requiredBeatId && !byCapacity.some(entry =>
        entry.providesBeatIds.includes(slot.requiredBeatId as string))) return failure(
        'milestone-unavailable', [issue(
          'composition.milestone.unavailable',
          `No candidate provides ${slot.requiredBeatId} at ${slot.slotId}.`,
          ['slots', slot.slotId], { slotId: slot.slotId, referenceId: slot.requiredBeatId },
        )],
      );
    }

    const selected: Array<{ slot: CompositionSlot; entry: StageCatalogEntry; regionId: string; biomeId: string }> = [];
    const used = new Set<string>();
    const initialBeats = new Set(request.context.revealedBeatIds);
    const completedEvents = new Set(request.context.completedEventIds);
    let destinationRejected = false;
    let manualFailure: { readonly slot: CompositionSlot; readonly entry: StageCatalogEntry;
      readonly reason: FitFailure } | undefined;

    const fitFailure = (
      entry: StageCatalogEntry,
      slot: CompositionSlot,
      availableBeats: ReadonlySet<string>,
    ): FitFailure | undefined => {
      const rule = actRule(request, slot.actId);
      const milestoneRule = milestone(request, slot.slotId);
      const manualStageId = manualById.get(slot.slotId);
      if (manualStageId && entry.stageId !== manualStageId) return 'manual';
      const previous = selected[selected.length - 1]?.entry;
      if (request.policyId === FIXED_NINE_COMPOSITION_POLICY_ID &&
        previous && !destinationCompatible(previous, entry.stageId)) {
        destinationRejected = true;
        return 'destination';
      }
      if (request.entryStageId && slot.slotId === 'act-1.entry' &&
        entry.stageId !== request.entryStageId) return 'entry';
      if (milestoneRule?.stageId && entry.stageId !== milestoneRule.stageId) return 'milestone';
      if (entry.role === 'milestone' && slot.kind !== 'milestone') return 'milestone';
      if (entry.eligibility === 'narrative-reserved' &&
        (slot.kind !== 'milestone' || !milestoneRule ||
          !milestoneRule.requiredBeatIds.every(id => entry.providesBeatIds.includes(id)))) return 'milestone';
      if (entry.allowedActIds.length > 0 && !entry.allowedActIds.includes(slot.actId)) return 'act';
      const difficulty = slot.depth + 1;
      if (difficulty < rule.difficulty.minimum || difficulty > rule.difficulty.maximum ||
        !entry.difficulty || difficulty < entry.difficulty.minimum ||
        difficulty > entry.difficulty.maximum) return 'difficulty';
      const regions = combinedAllowed(request.allowedRegionIds, rule.allowedRegionIds);
      const biomes = combinedAllowed(request.allowedBiomeIds, rule.allowedBiomeIds);
      if (!intersects(entry.regionIds, regions) || !intersects(entry.biomeIds, biomes)) return 'place';
      const minimumExits = request.minimumPhysicalExitsBySlot?.[slot.slotId] ?? 1;
      if (entry.maximumPhysicalExits < minimumExits) return 'capacity';
      if (!entry.requiredEventIds.every(id => completedEvents.has(id))) return 'narrative';
      if (!entry.requiredBeatIds.every(id => availableBeats.has(id))) return 'narrative';
      if (slot.requiredBeatId && !entry.providesBeatIds.includes(slot.requiredBeatId)) return 'milestone';
      if (milestoneRule && !milestoneRule.requiredBeatIds.every(id =>
        entry.providesBeatIds.includes(id))) return 'milestone';
      if (request.policyId === BRANCHING_NINE_COMPOSITION_POLICY_ID &&
        slot.slotId === 'act-1.intermediate-a' && entry.revisit === 'forbidden') return 'repeat';
      const alreadyUsed = used.has(entry.stageId);
      if (request.policyId === BRANCHING_NINE_COMPOSITION_POLICY_ID) {
        const repeatSlot = slot.slotId === 'act-3.rejoin';
        if (repeatSlot && (!alreadyUsed || entry.revisit !== 'repeatable' ||
          previous?.stageId === entry.stageId)) return 'repeat';
        if (!repeatSlot && alreadyUsed) return 'repeat';
      } else if (alreadyUsed &&
        (request.repetitionPolicy === 'forbid' || entry.revisit !== 'repeatable')) return 'repeat';
      return undefined;
    };

    const search = (index: number, availableBeats: ReadonlySet<string>): boolean => {
      if (index === slots.length) {
        const last = selected[selected.length - 1]?.entry;
        if (request.policyId === FIXED_NINE_COMPOSITION_POLICY_ID &&
          last && !destinationCompatible(last, CAMPAIGN_COMPLETE)) {
          destinationRejected = true;
          return false;
        }
        return new Set(selected.map(item => item.entry.stageId)).size === request.desiredStageCount &&
          requiredStageIds.every(id => selected.some(item => item.entry.stageId === id));
      }
      const slot = slots[index];
      const missing = requiredStageIds.filter(id => !selected.some(item => item.entry.stageId === id));
      if (missing.length > slots.length - index) return false;
      const ordered = candidates.filter(entry => {
        const failure = fitFailure(entry, slot, availableBeats);
        if (failure && entry.stageId === manualById.get(slot.slotId)) {
          manualFailure = { slot, entry, reason: failure };
        }
        return failure === undefined;
      }).sort((left, right) => {
        const leftRequired = missing.includes(left.stageId) ? 0 : 1;
        const rightRequired = missing.includes(right.stageId) ? 0 : 1;
        if (leftRequired !== rightRequired) return leftRequired - rightRequired;
        const leftScore = hashParts(String(request.seed), request.policyId, slot.slotId, left.stageId);
        const rightScore = hashParts(String(request.seed), request.policyId, slot.slotId, right.stageId);
        return leftScore - rightScore || compare(left.stageId, right.stageId);
      });
      for (const entry of ordered) {
        const rule = actRule(request, slot.actId);
        const regions = combinedAllowed(request.allowedRegionIds, rule.allowedRegionIds);
        const biomes = combinedAllowed(request.allowedBiomeIds, rule.allowedBiomeIds);
        const regionId = selectValue(entry.regionIds, regions, `${request.seed}|${slot.slotId}|region`);
        const biomeId = selectValue(entry.biomeIds, biomes, `${request.seed}|${slot.slotId}|biome`);
        if (!regionId || !biomeId) continue;
        selected.push({ slot, entry, regionId, biomeId });
        const wasUsed = used.has(entry.stageId);
        used.add(entry.stageId);
        const nextBeats = new Set(availableBeats);
        entry.providesBeatIds.forEach(id => nextBeats.add(id));
        if (search(index + 1, nextBeats)) return true;
        selected.pop();
        if (!wasUsed) used.delete(entry.stageId);
      }
      return false;
    };

    if (!search(0, initialBeats)) {
      if (manualFailure) {
        const mapped = FIT_FAILURE_MAPPING[manualFailure.reason];
        return failure(mapped.code, [issue(mapped.diagnosticCode,
          `${mapped.message} Slot ${manualFailure.slot.slotId}; stage ${manualFailure.entry.stageId}.`,
          ['manualAssignments', manualFailure.slot.slotId],
          { slotId: manualFailure.slot.slotId, stageId: manualFailure.entry.stageId })]);
      }
      // Structural per-slot impossibilities (milestone, capacity, act,
      // difficulty, narrative) already fail before the search. A failure here
      // is either an explicit-destination contradiction or an interaction
      // between constraints, so it is reported as such.
      const code: CampaignCompositionFailureCode = destinationRejected
        ? 'destination-incompatible' : 'composition-impossible';
      const diagnosticCode: CampaignCompositionDiagnosticCode = destinationRejected
        ? 'composition.destination.incompatible' : 'composition.assignment.impossible';
      return failure(code, [issue(diagnosticCode,
        destinationRejected
          ? 'Declared stage exits contradict the composed successor.'
          : 'No complete assignment satisfies all composition constraints.',
        ['assignments'])]);
    }

    const draftAssignments = selected.map(({ slot, entry, regionId, biomeId }) => ({
      slotId: slot.slotId,
      actId: slot.actId,
      depth: slot.depth,
      kind: slot.kind,
      stageId: entry.stageId,
      chapterId: entry.chapterId,
      manifestRevision: entry.manifestRevision,
      chapterRevision: entry.chapterRevision,
      role: entry.role,
      regionId,
      biomeId,
      difficulty: slot.depth + 1,
      maximumPhysicalExits: entry.maximumPhysicalExits,
      revisit: entry.revisit,
      requiredEventIds: entry.requiredEventIds,
      requiredBeatIds: entry.requiredBeatIds,
      providesBeatIds: entry.providesBeatIds,
      declaredExits: entry.exits.map(exit => Object.freeze({
        id: exit.id,
        targetStageId: exit.targetStageId,
      })),
    }));
    const catalogDigest = candidateDigest(candidates);
    const compositionId = computeCampaignCompositionId(CAMPAIGN_COMPOSITION_IDENTITY_VERSION, {
      policyId: request.policyId,
      policyVersion: 1,
      seed: String(request.seed),
      campaignId: request.campaignId,
      runId: request.runId,
      desiredStageCount: request.desiredStageCount,
      assignments: draftAssignments,
    });
    const assignments: readonly CampaignCompositionAssignment[] = Object.freeze(draftAssignments.map(value =>
      Object.freeze({ ...value, stageInstanceId: stageInstanceIdFor(compositionId, value.slotId) })));
    const snapshot = canonicalCampaignCompositionSnapshot({
      schema: CAMPAIGN_COMPOSITION_SNAPSHOT_SCHEMA,
      version: 1,
      identityVersion: CAMPAIGN_COMPOSITION_IDENTITY_VERSION,
      policyId: request.policyId,
      policyVersion: 1,
      compositionId,
      catalogDigest,
      campaignId: request.campaignId,
      campaignRevision: request.campaignRevision,
      runId: request.runId,
      seed: String(request.seed),
      desiredStageCount: request.desiredStageCount,
      repetitionPolicy: request.repetitionPolicy,
      acts: request.acts,
      mandatoryMilestones: request.mandatoryMilestones,
      requiredStageIds,
      allowedRegionIds: sortedUnique(request.allowedRegionIds),
      allowedBiomeIds: sortedUnique(request.allowedBiomeIds),
      minimumPhysicalExitsBySlot: Object.freeze({ ...(request.minimumPhysicalExitsBySlot ?? {}) }),
      context: request.context,
      assignments,
    });
    const generated = this.graphAdapter.generate(snapshot);
    if (!generated.ok) return failure('graph-generation-failed', generated.error.diagnostics.map(value => issue(
      'composition.graph.generation-failed', value.message, value.path,
      { referenceId: value.referenceId },
    )));
    if (!graphMatches(snapshot, generated.value)) return failure('graph-generation-failed', [issue(
      'composition.graph.incompatible', 'Generated graph does not preserve composition assignments.', ['graph'],
    )]);
    const destinationIssues = graphDestinationDiagnostics(snapshot, generated.value);
    if (destinationIssues.length > 0) return failure('destination-incompatible', destinationIssues);
    const selectedIds = new Set(assignments.map(value => value.stageId));
    const informational = [
      ...candidates.filter(entry => !selectedIds.has(entry.stageId)).map(entry => issue(
        'composition.candidate.not-selected', 'Eligible definition was not selected by this composition.',
        ['candidates', entry.stageId], { severity: 'info', stageId: entry.stageId, referenceId: entry.stageId },
      )),
      ...all.filter(entry => (allowList.size === 0 || allowList.has(entry.stageId)) &&
        !candidates.some(candidate => candidate.stageId === entry.stageId)).map(entry => issue(
        'composition.candidate.ineligible',
        `Definition is not eligible for composition: ${entry.eligibility}.`,
        ['candidates', entry.stageId], { severity: 'warning', stageId: entry.stageId, referenceId: entry.stageId },
      )),
    ];
    return Object.freeze({
      ok: true as const,
      value: Object.freeze({ snapshot, graph: generated.value, diagnostics: diagnostics(informational) }),
    });
  }

  public restore(value: unknown): CampaignCompositionResult {
    const analysis = analyzeCampaignCompositionSnapshot(value);
    if (analysis.compatibility === 'incompatible' || !analysis.snapshot) {
      const incompatibleIdentity = analysis.diagnostics.some(item =>
        item.code === 'composition.identity.unsupported' ||
        item.code === 'composition.identity.version-mismatch' ||
        item.code === 'composition.identity.mismatch');
      return failure(
        incompatibleIdentity ? 'persisted-composition-incompatible' : 'persisted-composition-invalid',
        analysis.diagnostics,
      );
    }
    const snapshot = analysis.snapshot;
    const catalogById = new Map(this.catalog.list().map(entry => [entry.stageId, entry]));
    const restorationIssues: CampaignCompositionDiagnostic[] = [];
    for (const assignment of snapshot.assignments) {
      const entry = catalogById.get(assignment.stageId);
      if (!entry) restorationIssues.push(issue(
        'composition.stage.missing', `Persisted stage is absent: ${assignment.stageId}.`,
        ['assignments', assignment.slotId], { stageId: assignment.stageId, slotId: assignment.slotId },
      ));
      else if (entry.manifestRevision !== assignment.manifestRevision ||
        entry.chapterRevision !== assignment.chapterRevision || entry.loadability !== 'loadable' ||
        !declaredExitsMatch(assignment, entry)) {
        restorationIssues.push(issue(
          'composition.revision.incompatible',
          `Persisted revisions or declared exits are unavailable for ${assignment.stageId}.`,
          ['assignments', assignment.slotId], { stageId: assignment.stageId, slotId: assignment.slotId },
        ));
      }
    }
    if (restorationIssues.length === 0 && snapshot.policyId === FIXED_NINE_COMPOSITION_POLICY_ID) {
      snapshot.assignments.forEach((assignment, index) => {
        const entry = catalogById.get(assignment.stageId);
        const target = snapshot.assignments[index + 1]?.stageId ?? CAMPAIGN_COMPLETE;
        if (entry && !destinationCompatible(entry, target)) {
          restorationIssues.push(issue(
            'composition.destination.incompatible',
            `Persisted stage exits no longer match the selected successor: ${assignment.stageId}.`,
            ['assignments', assignment.slotId], { stageId: assignment.stageId, slotId: assignment.slotId },
          ));
        }
      });
    }
    if (restorationIssues.length > 0) return failure(
      restorationIssues.some(item => item.code === 'composition.revision.incompatible')
        ? 'stage-revision-incompatible'
        : restorationIssues.some(item => item.code === 'composition.destination.incompatible')
          ? 'destination-incompatible' : 'stage-reference-missing',
      restorationIssues,
    );
    const generated = this.graphAdapter.generate(snapshot);
    if (!generated.ok || !graphMatches(snapshot, generated.value)) return failure('restore-failed', [issue(
      'composition.restore.failed', 'Persisted composition could not reproduce a compatible graph.', ['graph'],
    )]);
    const destinationIssues = graphDestinationDiagnostics(snapshot, generated.value);
    if (destinationIssues.length > 0) return failure('destination-incompatible', destinationIssues);
    return Object.freeze({
      ok: true as const,
      value: Object.freeze({ snapshot, graph: generated.value, diagnostics: Object.freeze([]) }),
    });
  }
}
