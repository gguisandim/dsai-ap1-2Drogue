import { readFileSync } from 'fs';
import { join } from 'path';

function source(...parts: readonly string[]): string {
  return readFileSync(join(__dirname, '..', ...parts), 'utf8');
}

/**
 * The Phaser scenes are thin renderers over the headless GameSessionService.
 * Node has no canvas, so these tests assert the wiring and dependency direction
 * instead of pretending to click a canvas.
 */
describe('Game mode menu wiring', () => {
  const menu = source('scenes', 'MenuScene.ts');
  const modes = source('scenes', 'GameModesScene.ts');
  const game = source('scenes', 'GameScene.ts');
  const main = source('main.ts');

  it('routes the main menu to game modes and the dedicated phase selector', () => {
    expect(menu).toContain("this.transitionTo('GameModesScene')");
    expect(menu).toContain("this.transitionTo('StageSelectScene')");
    expect(main).toContain("import { GameModesScene } from './scenes/GameModesScene'");
    expect(main).toContain("import { StageSelectScene } from './scenes/StageSelectScene'");
    expect(main).toContain('GameModesScene');
    expect(main).toContain('StageSelectScene');
    expect(main).toContain('CampaignCompletionScene');
    expect(main).toContain('CreditsScene');
  });

  it('starts classic, composed and individual sessions through the existing scene', () => {
    expect(modes).toContain("this.scene.start('GameScene', saved && isUmbraSave");
    expect(modes).toContain('macroCampaign: true');
    expect(modes).toContain("this.scene.start('GameScene', { campaignRuntime: runtime })");
    expect(modes).toContain("this.scene.start('GameScene', {");
    expect(modes).toContain('individualRuntime');
    expect(modes).toContain("this.scene.start('MenuScene')");
  });

  it('delegates validation to the session service instead of composing in the scene', () => {
    expect(modes).toContain('new GameSessionService');
    expect(modes).toContain('startRandomCampaign');
    expect(modes).toContain('startCustomCampaign');
    expect(modes).toContain('startIndividualStage');
    expect(modes).toContain('campaign-main');
    expect(modes).toContain('startMainCampaign');
    expect(modes).not.toMatch(/CampaignCompositionService|CampaignGraphGenerator|CampaignRouter|StageLoader/);
  });

  it('prefills the custom slots from a saved composed run', () => {
    expect(modes).toContain('savedCampaign?.assignments');
    expect(modes).toContain('this.customSelections.set(assignment.slotId, assignment.stageId)');
  });

  it('recovers an advanced composed run from the router instead of stale navigation', () => {
    expect(game).toContain('campaignRecoveryAttempt: this.campaignRecoveryAttempt + 1');
    expect(game).toContain('navigation: inspected.value');
    expect(game).toContain('injected.router.inspect()');
    expect(modes).toContain("savedCampaign?.status === 'active'");
    expect(modes).toContain("savedCampaign?.status === 'completed'");
  });

  it('runs individual stages with isolated memory progression and no campaign router', () => {
    expect(game).toContain('individualRuntime?: GameSceneIndividualRuntime');
    expect(game).toContain('new ProgressionService({ storage: new MemoryProgressionStorage() })');
    expect(game).toContain('this.campaignRouter = undefined');
  });

  it('keeps the classic macro entry point available', () => {
    expect(game).toContain("data?.macroCampaign === true");
    expect(game).toContain('configureMacroCampaign()');
  });

  it('selects linear or branching through the existing session API', () => {
    expect(modes).toContain('FIXED_NINE_COMPOSITION_POLICY_ID');
    expect(modes).toContain('BRANCHING_NINE_COMPOSITION_POLICY_ID');
    expect(modes).toContain('POLICY_LABELS');
    expect(modes).toContain('startBranchingCampaign');
    expect(modes).toContain('startRandomCampaign');
    expect(modes).toContain('startSelectedCampaign');
    expect(modes).toContain('savedCampaign.policyId');
    expect(modes).toContain('policyAvailable(FIXED_NINE_COMPOSITION_POLICY_ID)');
    expect(modes).toContain('BRANCHING_CAMPAIGN_REQUIRED_INSTANCE_COUNT');
  });
});
