jest.mock('phaser', () => ({
  __esModule: true,
  default: {
    Scene: class {},
    Physics: { Arcade: { Sprite: class {} } },
    Math: {
      Clamp: (value: number, min: number, max: number) => Math.max(min, Math.min(max, value)),
      Linear: (start: number, end: number, ratio: number) => start + (end - start) * ratio,
      Distance: { Between: () => 0 },
    },
    Input: { Keyboard: { JustDown: () => false, KeyCodes: { B: 66, ESC: 27, E: 69 } } },
    Scenes: { Events: { SHUTDOWN: 'shutdown' } },
  },
}));

import { GameStageCompositionRoot } from '../application/stages';
import { VERSE_SECTIONS } from '../data/VerseLevelData';
import { GameScene } from '../scenes/GameScene';

type SceneState = Record<string, any>;

function sceneShell(): { scene: GameScene; state: SceneState } {
  const scene = Object.create(GameScene.prototype) as GameScene;
  const state = scene as unknown as SceneState;
  state.dodgeHitTargets = new Set();
  state.floorImages = [];
  state.pendingExitTiles = [];
  return { scene, state };
}

function emptyGroup() {
  return { clear: jest.fn(), getChildren: jest.fn(() => []), countActive: jest.fn(() => 0) };
}

function prepareTransitionScene(state: SceneState): void {
  const groups = Array.from({ length: 6 }, emptyGroup);
  Object.assign(state, {
    progression: {
      recordStageCompleted: jest.fn(() => ({ currencyAwarded: 19 })),
      recordStageCompletedIdempotent: jest.fn(() => ({
        ok: true,
        value: { status: 'applied', update: { currencyAwarded: 19 } },
      })),
    },
    player: {
      hp: 5, magic: 50, halos: 100,
      addHalos: jest.fn(), setPosition: jest.fn(), setVelocity: jest.fn(),
      setVisible: jest.fn(), setActive: jest.fn(), setAlpha: jest.fn(),
      resetResourcesForNextStage: jest.fn(),
    },
    levelBannerText: { setText: jest.fn(), setVisible: jest.fn() },
    objectiveText: { setText: jest.fn() },
    cameras: { main: { flash: jest.fn(), setBounds: jest.fn() } },
    time: { now: 0, delayedCall: jest.fn((_delay: number, callback: () => void) => callback()) },
    scene: { start: jest.fn(), restart: jest.fn() },
    simulationBridge: { recordRoomEntered: jest.fn() },
    enemies: groups[0], items: groups[1], bullets: groups[2], enemyBullets: groups[3],
    wallTiles: groups[4], stairTiles: groups[5], summons: [],
    physics: { world: { setBounds: jest.fn() } },
    floorImages: [], pendingExitTiles: [], exitsRevealed: true,
    levelClearedBannerShowing: false, currentWaveIndex: 0, waveTransition: false,
  });
  state.buildMapFromDefinition = jest.fn();
  state.spawnEnemiesAndItems = jest.fn();
  state.spawnWave = jest.fn();
  state.showChapterTitle = jest.fn();
}

function exposePhysicalExit(state: SceneState, physicalExitId = 'physical.test'): void {
  state.campaignNavigation = {
    snapshot: {
      destinations: [{ physicalExitId, stageExitId: 'exit.test' }],
    },
  };
}

describe('GameScene branching campaign pilot', () => {
  it('keeps branchingCampaign off by default and does not create a router', () => {
    const { scene, state } = sceneShell();
    scene.init();
    expect(state.branchingCampaign).toBe(false);
    expect(state.branchingStageSource).toBe('legacy');
    expect(state.campaignRouter).toBeUndefined();
    expect(state.currentLevel).toBe(VERSE_SECTIONS[0]);
  });

  it('activates the real pilot only when requested and uses inspect physical ids', () => {
    const { scene, state } = sceneShell();
    scene.init({
      branchingCampaign: true,
      branchingRunId: 'pilot.scene-run',
      branchingRunSeed: 'scene-seed',
    } as any);
    state.queueCampaignExitTiles();

    expect(state.branchingStageSource).toBe('campaign');
    expect(state.campaignRouter).toBeDefined();
    expect(state.campaignNavigation.snapshot.destinations).toHaveLength(2);
    expect(state.pendingExitTiles.map((exit: any) => exit.physicalExitId)).toEqual(
      state.campaignNavigation.snapshot.destinations.map((exit: any) => exit.physicalExitId),
    );
  });

  it('prepares and confirms the selected physical exit, then rebuilds the target legacy stage', () => {
    const { scene, state } = sceneShell();
    scene.init({
      branchingCampaign: true,
      branchingRunId: 'pilot.scene-transition',
      branchingRunSeed: 'scene-seed',
    } as any);
    prepareTransitionScene(state);
    const beforeNode = state.campaignRouter.state().currentNodeId;
    const selected = state.campaignNavigation.snapshot.destinations[1];

    state.handleCampaignExitProximity(selected.physicalExitId, true, false);
    expect(state.campaignRouter.state().currentNodeId).toBe(beforeNode);
    expect(state.objectiveText.setText).toHaveBeenCalledWith('PRESSIONE E PARA ATRAVESSAR');
    state.handleCampaignExitProximity(selected.physicalExitId, false, true);
    expect(state.campaignRouter.state().currentNodeId).toBe(beforeNode);
    state.handleCampaignExitProximity(selected.physicalExitId, true, true);

    expect(state.campaignRouter.state().currentNodeId).toBe(selected.targetNodeId);
    expect(state.campaignRouter.state().currentNodeId).not.toBe(beforeNode);
    expect(state.currentLevel.id).toBe(selected.targetStageId);
    expect(state.progression.recordStageCompletedIdempotent).toHaveBeenCalledTimes(1);
    expect(state.progression.recordStageCompletedIdempotent).toHaveBeenCalledWith({
      stageId: VERSE_SECTIONS[0].id,
      difficulty: VERSE_SECTIONS[0].difficulty,
      parSeconds: VERSE_SECTIONS[0].parTime,
      operationId: expect.any(String),
    });
    expect(state.player.addHalos).toHaveBeenCalledWith(19);
    expect(state.campaignRouter.rewards().filter((reward: any) => reward.status === 'applied'))
      .toHaveLength(1);
    expect(state.buildMapFromDefinition).toHaveBeenCalledWith(state.currentLevel);
    expect(state.isTransitioning).toBe(false);
  });

  it('keeps navigation confirmed but defers the reward when the claim cannot persist', () => {
    const { scene, state } = sceneShell();
    scene.init();
    prepareTransitionScene(state);
    const target = VERSE_SECTIONS[1];
    state.campaignRouter = {
      prepare: jest.fn(() => ({
        ok: true,
        value: {
          preparationId: 'prepare.test',
          transitionId: 'transition.test',
          targetNodeId: 'node.next',
          destinationStage: { level: target },
        },
      })),
      confirm: jest.fn(() => ({ ok: true, value: { transition: { transitionId: 'transition.test' } } })),
      reward: jest.fn(() => ({
        transitionId: 'transition.test',
        stageInstanceId: 'node.source',
        stageId: VERSE_SECTIONS[0].id,
        difficulty: VERSE_SECTIONS[0].difficulty,
        parSeconds: VERSE_SECTIONS[0].parTime,
        status: 'pending',
      })),
      claimReward: jest.fn(() => ({
        ok: false,
        error: { code: 'persistence-failed', recovery: 'rolled-back' },
      })),
      acknowledgeReward: jest.fn(),
      inspect: jest.fn(() => ({
        ok: true,
        value: { snapshot: { destinations: [] }, loadedStage: { level: target } },
      })),
    };
    exposePhysicalExit(state);

    state.navigateCampaignExit('physical.test');

    expect(state.progression.recordStageCompletedIdempotent).not.toHaveBeenCalled();
    expect(state.currentLevel).toBe(target);
    expect(state.buildMapFromDefinition).toHaveBeenCalledWith(target);
    expect(state.levelBannerText.setText).toHaveBeenCalledWith('RECOMPENSA ADIADA: persistence-failed');
    expect(state.isTransitioning).toBe(false);
  });

  it('recovers instead of rebuilding a target with no inspected exits', () => {
    const { scene, state } = sceneShell();
    scene.init();
    prepareTransitionScene(state);
    const target = VERSE_SECTIONS[1];
    state.campaignRouter = {
      prepare: jest.fn(() => ({
        ok: true,
        value: {
          preparationId: 'prepare.test',
          transitionId: 'transition.test',
          targetNodeId: 'node.next',
          destinationStage: { level: target },
        },
      })),
      confirm: jest.fn(() => ({ ok: true, value: { transition: { transitionId: 'transition.test' } } })),
      reward: jest.fn(() => ({
        transitionId: 'transition.test',
        stageInstanceId: 'node.source',
        stageId: VERSE_SECTIONS[0].id,
        difficulty: VERSE_SECTIONS[0].difficulty,
        parSeconds: VERSE_SECTIONS[0].parTime,
        status: 'pending',
      })),
      claimReward: jest.fn(() => ({
        ok: true,
        value: {
          reward: {
            transitionId: 'transition.test',
            stageId: VERSE_SECTIONS[0].id,
            difficulty: VERSE_SECTIONS[0].difficulty,
            parSeconds: VERSE_SECTIONS[0].parTime,
            status: 'claimed',
          },
          persistence: 'skipped',
        },
      })),
      acknowledgeReward: jest.fn(() => ({ ok: true, value: { persistence: 'skipped' } })),
      inspect: jest.fn(() => ({
        ok: false,
        error: { code: 'binding-failed', recovery: 'unchanged' },
      })),
    };
    state.buildMapFromDefinition = jest.fn();
    exposePhysicalExit(state);

    state.navigateCampaignExit('physical.test');

    expect(state.progression.recordStageCompletedIdempotent).toHaveBeenCalledTimes(1);
    expect(state.buildMapFromDefinition).not.toHaveBeenCalled();
    expect(state.scene.restart).toHaveBeenCalledWith(expect.objectContaining({
      branchingCampaign: true,
      branchingRecoveryAttempt: 1,
    }));
    expect(state.levelBannerText.setText).toHaveBeenCalledWith(
      'TRANSIÇÃO CONFIRMADA; DESTINO INDISPONÍVEL: binding-failed',
    );
  });

  it('recovers when rebuilding a confirmed target throws', () => {
    const { scene, state } = sceneShell();
    scene.init({
      branchingCampaign: true,
      branchingRunId: 'pilot.rebuild-failure',
      branchingRunSeed: 'scene-seed',
    } as any);
    prepareTransitionScene(state);
    const selected = state.campaignNavigation.snapshot.destinations[0];
    state.buildMapFromDefinition = jest.fn(() => { throw new Error('rebuild fixture'); });

    state.handleCampaignExitProximity(selected.physicalExitId, true, true);

    expect(state.progression.recordStageCompletedIdempotent).toHaveBeenCalledTimes(1);
    expect(state.scene.restart).toHaveBeenCalledWith(expect.objectContaining({
      branchingCampaign: true,
      branchingRunId: 'pilot.rebuild-failure',
      branchingRecoveryAttempt: 1,
    }));
    expect(state.levelBannerText.setText).toHaveBeenCalledWith(
      'TRANSIÇÃO CONFIRMADA; FALHA AO RECONSTRUIR O DESTINO.',
    );
  });

  it('settles a pending reward once during scene recovery', () => {
    const { scene, state } = sceneShell();
    prepareTransitionScene(state);
    const pending = [{
      transitionId: 'transition.pending',
      stageInstanceId: 'node.source',
      stageId: VERSE_SECTIONS[0].id,
      difficulty: VERSE_SECTIONS[0].difficulty,
      parSeconds: VERSE_SECTIONS[0].parTime,
      status: 'pending',
    }];
    const unsettledRewards = jest.fn()
      .mockReturnValueOnce(pending)
      .mockReturnValue([]);
    state.campaignRouter = {
      unsettledRewards,
      reward: jest.fn(() => pending[0]),
      claimReward: jest.fn(() => ({
        ok: true,
        value: { reward: { ...pending[0], status: 'claimed' }, persistence: 'saved' },
      })),
      acknowledgeReward: jest.fn(() => ({ ok: true, value: { persistence: 'saved' } })),
    };

    state.recoverPendingCampaignRewards();
    state.recoverPendingCampaignRewards();

    expect(state.progression.recordStageCompletedIdempotent).toHaveBeenCalledTimes(1);
    expect(state.progression.recordStageCompletedIdempotent).toHaveBeenCalledWith({
      stageId: VERSE_SECTIONS[0].id,
      difficulty: VERSE_SECTIONS[0].difficulty,
      parSeconds: VERSE_SECTIONS[0].parTime,
      operationId: 'transition.pending',
    });
    expect(state.player.addHalos).toHaveBeenCalledWith(19);
    expect(state.campaignRouter.claimReward).toHaveBeenCalledTimes(1);
    expect(state.campaignRouter.acknowledgeReward).toHaveBeenCalledWith('transition.pending');
  });

  it('acknowledges a claimed reward only after the durable ledger deduplicates it', () => {
    const { scene, state } = sceneShell();
    prepareTransitionScene(state);
    const claimed = {
      transitionId: 'transition.claimed',
      stageInstanceId: 'node.source',
      stageId: VERSE_SECTIONS[0].id,
      difficulty: VERSE_SECTIONS[0].difficulty,
      parSeconds: VERSE_SECTIONS[0].parTime,
      status: 'claimed' as const,
    };
    state.progression.recordStageCompletedIdempotent = jest.fn(() => ({
      ok: true,
      value: { status: 'deduplicated', update: { currencyAwarded: 0 } },
    }));
    state.campaignRouter = {
      unsettledRewards: jest.fn(() => [claimed]),
      reward: jest.fn(() => claimed),
      claimReward: jest.fn(() => ({
        ok: false,
        error: { code: 'reward-already-claimed', recovery: 'unchanged' },
      })),
      acknowledgeReward: jest.fn(() => ({ ok: true, value: { persistence: 'saved' } })),
    };

    state.recoverPendingCampaignRewards();

    expect(state.progression.recordStageCompletedIdempotent).toHaveBeenCalledWith({
      stageId: VERSE_SECTIONS[0].id,
      difficulty: VERSE_SECTIONS[0].difficulty,
      parSeconds: VERSE_SECTIONS[0].parTime,
      operationId: 'transition.claimed',
    });
    expect(state.player.addHalos).not.toHaveBeenCalled();
    expect(state.campaignRouter.acknowledgeReward).toHaveBeenCalledWith('transition.claimed');
  });

  it('does not acknowledge a reward when durable progression application fails', () => {
    const { scene, state } = sceneShell();
    prepareTransitionScene(state);
    state.progression.recordStageCompletedIdempotent = jest.fn(() => ({
      ok: false,
      error: { code: 'persistence-failed', message: 'fixture failure' },
    }));
    const pending = {
      transitionId: 'transition.failure',
      stageInstanceId: 'node.source',
      stageId: VERSE_SECTIONS[0].id,
      difficulty: VERSE_SECTIONS[0].difficulty,
      parSeconds: VERSE_SECTIONS[0].parTime,
      status: 'pending' as const,
    };
    state.campaignRouter = {
      unsettledRewards: jest.fn(() => [pending]),
      reward: jest.fn(() => pending),
      claimReward: jest.fn(() => ({
        ok: true,
        value: { reward: { ...pending, status: 'claimed' }, persistence: 'saved' },
      })),
      acknowledgeReward: jest.fn(),
    };

    state.recoverPendingCampaignRewards();

    expect(state.campaignRouter.claimReward).toHaveBeenCalledTimes(1);
    expect(state.campaignRouter.acknowledgeReward).not.toHaveBeenCalled();
    expect(state.levelBannerText.setText).toHaveBeenCalledWith(
      'RECOMPENSA NÃO REGISTRADA; TENTE NOVAMENTE NO RESTART.',
    );
  });

  it('keeps the current map and reward untouched when confirmation rolls back', () => {
    const { scene, state } = sceneShell();
    scene.init();
    prepareTransitionScene(state);
    const current = state.currentLevel;
    state.campaignRouter = {
      prepare: jest.fn(() => ({ ok: true, value: { preparationId: 'prepare.test' } })),
      confirm: jest.fn(() => ({
        ok: false,
        error: { code: 'persistence-failed', recovery: 'rolled-back' },
      })),
    };
    exposePhysicalExit(state);

    state.navigateCampaignExit('physical.test');

    expect(state.currentLevel).toBe(current);
    expect(state.progression.recordStageCompletedIdempotent).not.toHaveBeenCalled();
    expect(state.buildMapFromDefinition).not.toHaveBeenCalled();
    expect(state.isTransitioning).toBe(false);
  });

  it('falls back to the exact legacy flow when pilot creation fails', () => {
    const create = jest.spyOn(GameStageCompositionRoot.prototype, 'createBranchingCampaign')
      .mockReturnValue({
        ok: false,
        error: {
          code: 'run-persistence-failed',
          error: { code: 'storage-read-failed', message: 'offline', diagnostics: [], recovery: 'storage-state-unknown' },
        },
      });
    const { scene, state } = sceneShell();
    scene.init({ branchingCampaign: true } as any);

    expect(state.branchingStageSource).toBe('rollback');
    expect(state.campaignRouter).toBeUndefined();
    expect(state.currentLevel).toBe(VERSE_SECTIONS[0]);
    expect(state.allLevels).toBe(VERSE_SECTIONS);
    create.mockRestore();
  });

  it('preserves branching identity when death restarts the confirmed node', () => {
    const { scene, state } = sceneShell();
    scene.init({
      branchingCampaign: true,
      branchingRunId: 'pilot.restart-run',
      branchingRunSeed: 731,
    } as any);
    const player = {
      hp: 5, halos: 4321,
      takeDamage: jest.fn((amount: number) => { player.hp = Math.max(0, player.hp - amount); }),
      setVelocity: jest.fn(), setActive: jest.fn(),
    };
    const restart = jest.fn();
    Object.assign(state, {
      player,
      simulationBridge: { recordDamage: jest.fn() },
      progression: { recordDamageTaken: jest.fn() },
      levelBannerText: { setText: jest.fn(), setVisible: jest.fn() },
      time: { delayedCall: jest.fn((_delay: number, callback: () => void) => callback()) },
      scene: { restart },
      playerDamageCooldown: 0,
      isTransitioning: false,
    });

    state.damagePlayer(10);

    expect(restart).toHaveBeenCalledWith(expect.objectContaining({
      branchingCampaign: true,
      branchingRunId: 'pilot.restart-run',
      branchingRunSeed: 731,
      halos: 4321,
    }));
  });
});
