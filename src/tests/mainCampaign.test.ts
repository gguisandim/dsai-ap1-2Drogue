import {
  MAIN_CAMPAIGN_ID,
  MAIN_CAMPAIGN_RUN_STORAGE_KEY,
  MAIN_CAMPAIGN_STAGE_IDS,
  GameSessionService,
} from '../application/stages';
import { MemorySaveStorage } from '../narrative';

describe('six-stage main campaign', () => {
  it('creates, resumes, traverses, completes and restarts the isolated route', () => {
    const storage = new MemorySaveStorage();
    const service = new GameSessionService({ storage });
    const menu = service.menuState();
    expect(menu.modes.find(mode => mode.mode === 'campaign-main')).toMatchObject({ enabled: true });

    const started = service.startMainCampaign({
      runId: 'run.main-six.test',
      runSeed: 'seed.main-six.test',
    });
    expect(started.ok).toBe(true);
    if (!started.ok) return;
    expect(started.value.graph.campaignId).toBe(MAIN_CAMPAIGN_ID);
    expect([...started.value.graph.nodes].sort((left, right) => left.depth - right.depth)
      .map(node => node.stageId)).toEqual(MAIN_CAMPAIGN_STAGE_IDS);
    expect(storage.read(MAIN_CAMPAIGN_RUN_STORAGE_KEY)).toBeDefined();

    const savedResources = started.value.router.persistPlayerResources({
      stageInstanceId: started.value.router.state().currentNodeId,
      hp: 3,
      magic: 7.5,
      halos: 1234,
    });
    expect(savedResources).toMatchObject({ ok: true });

    const restored = new GameSessionService({ storage }).startMainCampaign();
    expect(restored).toMatchObject({ ok: true, value: { persistence: 'restored' } });
    if (!restored.ok) return;
    expect(restored.value.router.state().playerResources).toMatchObject({
      hp: 3,
      magic: 7.5,
      halos: 1234,
    });

    for (let index = 0; index < MAIN_CAMPAIGN_STAGE_IDS.length; index += 1) {
      const state = restored.value.router.state();
      const edge = state.graph.edges.find(candidate => candidate.sourceNodeId === state.currentNodeId);
      expect(edge).toBeDefined();
      if (!edge) return;
      restored.value.router.setAccess({
        eligibleEdgeIds: [],
        unlockedStageExitIds: [edge.exitSlotId],
      });
      const inspected = restored.value.router.inspect();
      expect(inspected.ok).toBe(true);
      if (!inspected.ok) return;
      const destination = inspected.value.snapshot.destinations.find(item =>
        item.edgeId === edge.id);
      expect(destination?.available).toBe(true);
      if (!destination) return;
      const prepared = restored.value.router.prepare(destination.physicalExitId);
      if (!prepared.ok) throw new Error(JSON.stringify(prepared.error));
      const confirmed = restored.value.router.confirm(prepared.value.preparationId);
      expect(confirmed.ok).toBe(true);
      if (!confirmed.ok) return;
      if (index < MAIN_CAMPAIGN_STAGE_IDS.length - 1) {
        expect(confirmed.value.state.status).toBe('active');
        expect(confirmed.value.state.playerResources).toBeUndefined();
      } else {
        expect(confirmed.value.state.status).toBe('completed');
      }
    }

    expect(new GameSessionService({ storage }).menuState().savedMainCampaign?.status).toBe('completed');
    expect(new GameSessionService({ storage }).startMainCampaign())
      .toMatchObject({ ok: false, error: { code: 'run-completed' } });
    const newRun = new GameSessionService({ storage }).startMainCampaign({
      newRun: true,
      replaceExistingRun: true,
      runId: 'run.main-six.after-completion',
      runSeed: 'seed.main-six.after-completion',
    });
    expect(newRun).toMatchObject({ ok: true, value: { persistence: 'created' } });
  });
});
