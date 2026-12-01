# Etapa 9.34 — Interface, responsividade e catálogo

## Critérios de aceitação

- Componentes reutilizáveis calculam pilhas de conteúdo e fileiras de ações
  dentro dos limites definidos, com margens e intervalos mensuráveis; textos
  extensos quebram linha antes de invadir ações ou os limites do painel.
- Diálogo, tutorial de controles, detalhes do catálogo e painéis da Forja
  dimensionam o conteúdo pelo espaço lógico do Phaser. Conteúdo variável não
  pode ficar fora do respectivo painel.
- A introdução de gameplay apresenta um botão delimitado COMEÇAR, com área
  clicável coincidente com a apresentação e confirmação por mouse, toque,
  Enter e Espaço. Cada ativação inicia a fase uma única vez pela rotina
  existente; nenhuma regra de combate ou progressão muda.
- Abas e submenus usam a composição de fundo florestal comum. Fundos das fases
  jogáveis e seus atores, animações, atributos, hitboxes e comportamento ficam
  intactos.
- O catálogo separa classes jogáveis, NPCs encontrados em fases carregáveis,
  criaturas registradas e armas. IDs de NPC não se repetem; a lista não
  apresenta referências inexistentes como entidades disponíveis.
- Testes dirigidos verificam limites do layout, contagem/identidade do catálogo
  e ativação da introdução por teclado. A inspeção real registra capturas antes
  e depois das principais telas e verifica 1920×1080, 1366×768, 1280×720,
  1024×768, 390×844 e 844×390.
- A entrega executa os gates do repositório, build (inclui typecheck), suíte
  completa e validação de assets de publicação. Sem script de lint configurado,
  o relatório registra essa limitação, sem introduzir ferramenta nova.
