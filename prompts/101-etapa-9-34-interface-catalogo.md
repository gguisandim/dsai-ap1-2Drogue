# Registro da Etapa 9.34 - Interface e catálogo

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-11-30-etapa-9-34-interface-catalogo`
- Data: `2026-11-30`
- Agente: `OpenAI Codex`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-11-30-etapa-9-34-interface-catalogo.md`
- Commit: `pendente`
- Execução: `pendente`

## Arquivos modificados

- `SPEC/2026-11-30-etapa-9-34-interface-catalogo.md`
- `SPEC/README.md`
- `prompts/101-etapa-9-34-interface-catalogo.md`


## Prompt efetivamente recebido

```text
Execute uma revisão integral de UI/UX, responsividade, consistência visual e atualização do catálogo do Umbra Trail.

Antes de implementar, leia AGENTS.md, SPECs e documentação existente. Registre esta demanda como uma nova etapa de desenvolvimento, seguindo a numeração atual do projeto.

**1. Correção global de enquadramento e sobreposição**

Inspecione todas as cenas, menus, submenus, modais, diálogos, tutoriais, HUDs, editores e interfaces do jogo.

Corrija especialmente:
- Textos ultrapassando as bordas das caixas de diálogo.
- Nomes de NPCs posicionados fora dos respectivos painéis.
- Instruções sobrepostas às descrições dos personagens.
- Botões sobrepostos aos títulos e indicadores de fase.
- Botões ultrapassando os limites dos painéis, como ocorre na Forja de Fases.
- Textos cortados, desalinhados ou com espaçamento inadequado.
- Elementos interativos com áreas clicáveis inconsistentes.

Implemente um sistema reutilizável de layout com margens internas, alinhamento, quebra automática de texto, dimensionamento dinâmico de containers, espaçamento e adaptação à resolução.

Evite correções isoladas baseadas exclusivamente em coordenadas fixas. Resolva a causa estrutural dos problemas.

**2. Padronização do botão de início**

Substitua todas as ocorrências de "CLIQUE PARA COMEÇAR" apresentadas como texto simples por um botão explícito e funcional, com:
- Texto "COMEÇAR".
- Caixa delimitada e visualmente destacada.
- Estados normal, hover, pressionado e foco.
- Área clicável correspondente ao tamanho visual.
- Suporte a mouse, teclado e toque.
- Transição visual consistente ao iniciar.

Padronize esse componente em todas as fases, apresentações de personagens e telas introdutórias aplicáveis. Preserve as regras existentes de início e progressão.

**3. Padronização dos fundos dos menus**

Mapeie todas as abas e submenus acessíveis pela interface principal.

Estabeleça um padrão visual compartilhado para:
- Imagem ou composição de fundo.
- Sobreposição de escurecimento.
- Paleta cromática.
- Bordas e molduras.
- Tipografia.
- Transições.
- Painéis e botões.

Utilize a identidade visual atual do Umbra Trail como referência, preservando sua estética medieval sombria e pixel art.

Centralize a implementação em componentes reutilizáveis. Preserve os fundos específicos das fases jogáveis.

**4. Atualização integral do catálogo de personagens e criaturas**

Audite o estado real do projeto, cruzando:
- Assets existentes.
- Sprites e animações.
- Registros de carregamento.
- Catálogos internos.
- Personagens jogáveis.
- NPCs.
- Adversários.
- Chefes.
- Criaturas regionais.
- Referências nas fases.
- Entidades efetivamente utilizadas em runtime.

Atualize o catálogo para refletir fielmente o conteúdo atual do jogo.

Inclua personagens existentes que ainda não estejam catalogados. Corrija nomes, imagens, descrições, categorias e informações desatualizadas.

Identifique entidades implementadas, planejadas, descontinuadas e não utilizadas. Não apresente conteúdo inexistente como jogável ou disponível.

Remova da exibição ativa referências obsoletas, preservando registros históricos quando necessário.

Não invente personagens para preencher o catálogo. Não exclua assets ou entidades apenas porque não aparecem em determinada fase.

Preserve integralmente os adversários originais, suas animações, atributos, comportamentos e mecânicas, conforme AGENTS.md.

**5. Validação visual e funcional**

Execute o jogo em ambiente real e inspecione todas as interfaces afetadas.

Valide diferentes resoluções, incluindo:
- 1920 × 1080.
- 1366 × 768.
- 1280 × 720.
- 1024 × 768.
- Viewports mobile compatíveis com o projeto.

Crie testes automatizados para detectar:
- Overflow de textos.
- Sobreposição indevida de componentes.
- Elementos fora dos limites dos painéis.
- Botões inacessíveis.
- Inconsistências no catálogo.
- Regressões de navegação.

Produza capturas comparativas antes/depois das principais interfaces corrigidas. Não considere a tarefa concluída apenas porque o build passou.

**6. Documentação e entrega**

- Atualize SPECs, diário, checklist e registros de desenvolvimento.
- Execute todos os testes, gates, typecheck, lint e build aplicáveis.
- Corrija todas as falhas introduzidas.
- Preserve as funcionalidades e modernizações anteriores.
- Não produza código morto ou duplicações desnecessárias.
- Faça commits incrementais diretamente na main.
- Realize push e verifique a publicação no GitHub Pages.
- Apresente um relatório final das interfaces corrigidas, componentes reutilizáveis, alterações no catálogo e resultados das validações.

**AUTONOMIA TOTAL DE EXECUÇÃO**

Você está autorizado a executar todas as operações necessárias ao cumprimento desta demanda, incluindo comandos npm, instalação de dependências necessárias, execução de scripts, testes, servidores locais, Playwright, Chromium, capturas de tela, edição de arquivos, Git, commits, pushes e deploy.

Não solicite confirmação para operações rotineiras. Tome decisões técnicas autonomamente, resolva erros, repita validações quando necessário e avance entre as etapas sem interrupções.

Não encerre a execução após planejamento, diagnóstico ou implementação parcial. Continue até concluir integralmente todas as demandas e validar o resultado.

Não utilize force push, não descarte alterações válidas de colaboradores e não altere mecânicas fora do escopo solicitado.
```
