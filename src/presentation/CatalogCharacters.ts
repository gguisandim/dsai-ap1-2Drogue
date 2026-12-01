import { GameSessionService } from '../application/stages';
import { LEGACY_RESOLVED_NPC_SPRITE } from '../stages';
import { ENEMY_PRESENTATIONS, IMPLEMENTED_ENEMY_IDS } from '../data/EnemyPresentation';

const NPC_ROLES = {
  story: 'Narrativa', quest: 'Missão', merchant: 'Comércio', ambient: 'Ambientação',
};

function loadCatalogStages(service: GameSessionService) {
  return (service.catalog?.list() ?? []).flatMap(entry => {
    if (entry.loadability !== 'loadable') return [];
    const opened = service.startIndividualStage(entry.stageId);
    if (!opened.ok) {
      throw new Error(`Could not load catalog stage "${entry.stageId}": ${opened.error.message}`);
    }
    return [opened.value.loadedStage];
  });
}

export function listPlayableStageNpcs(service = new GameSessionService()) {
  const seen = new Set<string>();
  return loadCatalogStages(service).flatMap(stage => stage.npcs.flatMap(npc => {
      if (seen.has(npc.id)) return [];
      seen.add(npc.id);
      const sprite = stage.presentation?.npcSprites[npc.presentationId] ?? LEGACY_RESOLVED_NPC_SPRITE;
      const dialogue = stage.dialogues.find(item => item.id === npc.interactionDialogueId);
      const line = dialogue?.nodes.find(node => node.speakerId === npc.id)?.text;
      return [{
        id: npc.id,
        name: npc.displayName,
        subtitle: `NPC · ${NPC_ROLES[npc.role]}`,
        description: `Local: ${stage.manifest.title}.`,
        lore: line,
        iconKey: sprite.textureKey,
        iconFrame: sprite.frame,
        tint: sprite.tint,
      }];
  }));
}

export function listCatalogCreatures(service = new GameSessionService()) {
  const base = IMPLEMENTED_ENEMY_IDS.map(id => {
    const enemy = ENEMY_PRESENTATIONS[id];
    return {
      id: `enemy.${id}`,
      name: enemy.name, subtitle: enemy.title, description: enemy.description, lore: enemy.lore,
      iconKey: String(enemy.textureKey), iconFrame: 0 as string | number | undefined, tint: enemy.tint as number | undefined,
    };
  });
  const knownSprites = new Set([
    'sprite.legacy.affinity',
    'sprite.legacy.applaud',
    'sprite.legacy.fortitudo',
    'sprite.legacy.miniboss',
  ]);
  const names: Readonly<Record<string, string>> = {
    'sprite.corrupted.minas.guardian': 'Guardião do Lastro',
    'sprite.corrupted.minas.corrupted-guardian': 'Guardião Corrompido',
    'sprite.corrupted.minas.heart': 'Coração de Lastro',
    'sprite.corrupted.minas.corrupted-heart': 'Coração Corrompido',
    'sprite.final.palacio.lacaio': 'Lacaio do Credor',
    'sprite.final.palacio.arqueiro': 'Arqueiro do Credor',
    'sprite.final.palacio.miniboss': 'Sentinela do Credor',
    'sprite.final.palacio.credor': 'O Credor',
    'sprite.final.palacio.corrupted.lacaio': 'Lacaio Corrompido',
    'sprite.final.palacio.corrupted.arqueiro': 'Arqueiro Corrompido',
    'sprite.final.palacio.corrupted.miniboss': 'Sentinela Corrompida',
    'sprite.final.palacio.corrupted.credor': 'O Credor Corrompido',
  };
  const stages = loadCatalogStages(service);
  let legacyMinibossAdded = false;
  for (const stage of stages) {
    const encounters = stage.encounter?.waves.flatMap(wave => wave.enemies) ?? [];
    for (const encounter of encounters) {
      const sprite = stage.presentation?.enemySprites[encounter.type];
      if (!sprite) continue;
      if (sprite.id === 'sprite.legacy.miniboss' && encounter.type === 'miniboss') {
        if (!legacyMinibossAdded) {
          base.push({
            id: 'enemy.sevido',
            name: 'Sevido',
            subtitle: `Minichefe · ${stage.manifest.title}`,
            description: `Minichefe presente em ${stage.manifest.title}.`,
            lore: '',
            iconKey: sprite.textureKey,
            iconFrame: sprite.frame,
            tint: sprite.tint,
          });
          legacyMinibossAdded = true;
        }
        continue;
      }
      const name = names[sprite.id];
      if (!name || knownSprites.has(sprite.id)) continue;
      knownSprites.add(sprite.id);
      const kind = encounter.type === 'boss'
        ? 'Chefe'
        : encounter.type === 'miniboss'
          ? 'Minichefe'
          : 'Criatura';
      base.push({
        id: `enemy.${sprite.id}`,
        name,
        subtitle: `${kind} · ${stage.manifest.title}`,
        description: `${kind} presente em ${stage.manifest.title}.`,
        lore: '',
        iconKey: sprite.textureKey,
        iconFrame: sprite.frame,
        tint: sprite.tint,
      });
    }
  }
  return base;
}
