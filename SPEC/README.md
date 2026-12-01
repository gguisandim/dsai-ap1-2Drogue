# Especificações do Umbra Trail

Cada arquivo descreve uma parte do sistema antes do código correspondente entrar no histórico.

## Regra de trabalho

- O nome segue `AAAA-MM-DD-<parte>.md`.
- A data no nome e no título é a data em que a spec foi escrita.
- Cada spec entra em um commit anterior à implementação descrita.
- Ajuste pequeno modifica a spec existente antes do código.
- Mudança de rumo cria uma spec nova, datada, que declara qual documento ou parte substitui.
- Todo critério de aceitação deve ser observável ou verificável por teste, build, inspeção ou execução.
- Código gerado também precisa de spec para o gerador e para o comportamento consumido pelo jogo.

## Ordem histórica

| Data | Parte |
|---|---|
| 2026-12-01 | [Identificação do build publicado no Pages](./2026-12-01-pages-build-identification.md) |
| 2026-09-29 | [Visão geral](./2026-09-29-visao-geral.md) |
| 2026-09-30 | [Combate de jogabilidade](./2026-09-30-combate-jogabilidade.md) |
| 2026-10-01 | [Fases, loja e áudio](./2026-10-01-fases-loja-audio.md) |
| 2026-10-02 | [Fluxo de cenas e interface](./2026-10-02-fluxo-cenas-interface.md) |
| 2026-10-02 | [Personagem, classes e controles](./2026-10-02-personagem-classes-controles.md) |
| 2026-10-02 | [Perfil e configurações](./2026-10-02-perfil-configuracoes-persistencia.md) |
| 2026-10-02 | [Animações e recursos visuais](./2026-10-02-animacao-recursos-visuais.md) |
| 2026-10-03 | [Ondas, versos, combos e invocações](./2026-10-03-ondas-versos-combos-invocacoes.md) |
| 2026-10-03 | [Catálogo e conteúdo](./2026-10-03-catalogo-conteudo.md) |
| 2026-10-05 | [Núcleo de simulação e eventos](./2026-10-05-nucleo-simulacao-eventos.md) |
| 2026-10-05 | [Geração procedural](./2026-10-05-geracao-procedural.md) |
| 2026-10-05 | [Motor de combate, habilidades e efeitos](./2026-10-05-motor-combate-habilidades-efeitos.md) |
| 2026-10-05 | [Progressão entre fases e recursos](./2026-10-05-progressao-fases-recursos.md) |
| 2026-10-06 | [Pacotes de conteúdo gerado](./2026-10-06-pacotes-conteudo-gerado.md) |
| 2026-10-06 | [IA, navegação e táticas](./2026-10-06-ia-navegacao-taticas.md) |
| 2026-10-06 | [Progressão persistente](./2026-10-06-progressao-persistente.md) |
| 2026-10-06 | [Editor e forja de fases](./2026-10-06-editor-forja-fases.md) |
| 2026-10-06 | [Cenários de simulação e qualidade](./2026-10-06-cenarios-simulacao-qualidade.md) |
| 2026-10-06 | [Integração dos sistemas](./2026-10-06-integracao-sistemas.md) |
| 2026-10-06 | [Combate, coletas e bestiário](./2026-10-06-combate-coletas-bestiario.md) |
| 2026-10-06 | [Armas do catálogo](./2026-10-06-armas-catalogo.md) |
| 2026-10-06 | [Entrega, documentação e publicação](./2026-10-06-entrega-documentacao-deploy.md) |
| 2026-10-27 | [Arquitetura de campanha narrativa modular](./2026-10-27-arquitetura-campanha-modular.md) |
| 2026-10-28 | [Campanha procedural ramificada com saídas físicas](./2026-10-28-campanha-procedural-ramificada.md) |
| 2026-10-28 | [Campanha por rotas independentes — Etapa 9.1](./2026-10-28-campanha-rotas-independentes.md) |
| 2026-10-28 | [Umbra World Lab](./2026-10-28-umbra-world-lab.md) |
| 2026-10-29 | [Auditoria arquitetural e racionalização de código — Etapa 9.2A.2](./2026-10-29-auditoria-racionalizacao-codigo.md) |
| 2026-10-29 | [Primeira região amazônica jogável: Igapó — Etapa 9.3A](./2026-10-29-primeira-regiao-amazonica-igapo.md) |
| 2026-10-29 | [Modularização de fases e narrativa interativa — Etapa 9.3B](./2026-10-29-etapa-9-3b-modularizacao-narrativa.md) |
| 2026-10-29 | [Execução de comandos narrativos e escolhas — Etapa 9.4A](./2026-10-29-etapa-9-4a-comandos-narrativos.md) |
| 2026-10-29 | [Integração dos eventos de gameplay com a narrativa — Etapa 9.4B](./2026-10-29-etapa-9-4b-integracao-eventos-gameplay-narrativa.md) |
| 2026-10-29 | [Liquidação de recompensas e conclusão de fases — Etapa 9.4C](./2026-10-29-etapa-9-4c-recompensas-conclusao-fases.md) |
| 2026-10-30 | [Homologação integrada do ciclo narrativo — Etapa 9.4D](./2026-10-30-etapa-9-4d-homologacao-ciclo-narrativo.md) |
| 2026-10-30 | [Contratos de autoria independente, capabilities e compatibilidade — Etapa 9.5](./2026-10-30-etapa-9-5-contratos-autoria-capabilities.md) |
| 2026-10-30 | [Apresentação visual extensível de fases e biomas — Etapa 9.5B.1](./2026-10-30-etapa-9-5b1-apresentacao-visual-biomas.md) |
| 2026-10-30 | [Apresentação de entidades e ambientação por fase — Etapa 9.5B.2](./2026-10-30-etapa-9-5b2-entidades-ambientacao.md) |
| 2026-10-31 | [Catálogo dinâmico de fases — Etapa 9.6A](./2026-10-31-etapa-9-6a-catalogo-dinamico-fases.md) |
| 2026-10-31 | [Eficiência do desenvolvimento assistido por IA — Etapa 1](./2026-10-31-eficiencia-desenvolvimento-assistido-etapa-1.md) |
| 2026-10-31 | [Composição determinística de campanhas — Etapa 9.6B](./2026-10-31-etapa-9-6b-composicao-deterministica-campanhas.md) |
| 2026-10-31 | [Menu de campanhas e modos de jogo — Etapa 9.6C](./2026-10-31-etapa-9-6c-menu-modos-jogo.md) |
| 2026-10-31 | [Estabilização, persistência e transições — Etapa 9.6D](./2026-10-31-etapa-9-6d-estabilizacao-persistencia-transicoes.md) |
| 2026-10-31 | [Desacoplamento do motor e encontros declarativos — Etapa 9.6E.1](./2026-10-31-etapa-9-6e1-desacoplamento-motor-encontros.md) |
| 2026-10-31 | [Topologias flexíveis, bifurcações e revisitas — Etapa 9.6E.2](./2026-10-31-etapa-9-6e2-topologias-flexiveis-revisitas.md) |
| 2026-10-31 | [Consolidação de contratos, identidades e persistência versionada — Etapa 9.6E.3](./2026-10-31-etapa-9-6e3-versionamento-identidades-snapshots.md) |
| 2026-10-31 | [Template de autoria de capítulos independentes — Etapa 9.7A](./2026-10-31-etapa-9-7a-template-autoria-capitulos.md) |
| 2026-10-31 | [CLI de criação, validação e inspeção de capítulos — Etapa 9.7B](./2026-10-31-etapa-9-7b-cli-autoria-validacao-capitulos.md) |
| 2026-10-31 | [Registro, execução visual e integração de assets reais — Etapa 9.7C](./2026-10-31-etapa-9-7c-registro-execucao-visual-assets.md) |
| 2026-10-31 | [World Lab visual e padronização da direção de arte — Etapa 9.7D](./2026-10-31-etapa-9-7d-world-lab-visual-direcao-arte.md) |
| 2026-10-31 | [Reformulação UI/UX e localização do World Lab — Etapa 9.7E](./2026-10-31-etapa-9-7e-reformulacao-ui-ux-localizacao-world-lab.md) |
| 2026-10-31 | [Estética e efeitos do capítulo inicial “Raiz do Mundo” — Etapa 10.0](./2026-10-31-etapa-10-0-estetica-efeitos-capitulo-inicial.md) |
| 2026-11-01 | [Fases panorâmicas e progressão narrativa do Igapó — Etapa 9.8](./2026-11-01-etapa-9-8-fases-panoramicas-igapo.md) |
| 2026-11-01 | [Correção jogável e direção de arte do Igapó — Etapa 9.8.1](./2026-11-01-etapa-9-8-1-correcao-jogavel-direcao-arte-igapo.md) |
| 2026-11-02 | [Redesign visual do Igapó das Memórias](./2026-11-02-redesign-visual-igapo-das-memorias.md) |
| 2026-11-02 | [Redesign do Igapó: geometria autoral e duas apresentações](./2026-11-02-redesign-igapo-geometria-e-variantes.md) |
| 2026-11-05 | [Contexto de autoria para agentes externos — Etapa 9.9](./2026-11-05-etapa-9-9-contexto-autoria-agentes-externos.md) |
| 2026-11-05 | [Planejamento estruturado de fases — Etapa 9.10](./2026-11-05-etapa-9-10-planejamento-estruturado-fases.md) |
| 2026-11-05 | [Geometria panorâmica reutilizável — Etapa 9.11](./2026-11-05-etapa-9-11-geometria-panoramica.md) |
| 2026-11-05 | [Validação automatizada de jogabilidade — Etapa 9.12](./2026-11-05-etapa-9-12-validacao-automatizada-jogabilidade.md) |
| 2026-11-05 | [Homologação de runtime e diagnósticos no World Lab — Etapa 9.13](./2026-11-05-etapa-9-13-homologacao-runtime-world-lab.md) |
| 2026-11-05 | [Homologação integrada de campanhas e automação do World Lab — Etapa 9.14](./2026-11-05-etapa-9-14-homologacao-campanhas-world-lab.md) |
| 2026-11-05 | [Fase 1 — Floresta das Raízes](./2026-11-05-fase-1-floresta-das-raizes.md) |
| 2026-11-06 | [Refinamento artístico da Floresta das Raízes](./2026-11-06-refinamento-artistico-floresta-das-raizes.md) |
| 2026-11-10 | [Polimento ambiental e direção de arte do Igapó das Memórias](./2026-11-10-polimento-ambiental-igapo-das-memorias.md) |
| 2026-11-12 | [Conversão de Paradiso Gardens em Jardins das Flores Veladas](./2026-11-12-conversao-paradiso-jardins-flores-veladas.md) |
| 2026-11-12 | [Refinamento agressivo de Jardins das Flores Veladas](./2026-11-12-refinamento-agressivo-jardins-flores-veladas.md) |
| 2026-11-16 | [Modernização do Menu do Umbra Trail — Etapa 9.15](./2026-11-16-etapa-9-15-modernizacao-menu.md) |
| 2026-11-16 | [Auditoria técnica e plano de modernização de fases e menu](./2026-11-16-auditoria-fases-menu.md) |
| 2026-11-16 | [Normalização LF de SVGs entre plataformas](./2026-11-16-normalizacao-lf-svg.md) |
| 2026-11-18 | [Redesign autoral das classes jogáveis em fantasia amazônica](./2026-11-18-redesign-classes-amazonicas.md) |
| 2026-11-18 | [Atualização de identidade e desvinculação do repositório original — Etapa 9.16](./2026-11-18-etapa-9-16-identidade-repositorio.md) |
| 2026-11-21 | [Palácio do Credor — fase final autoral](./2026-11-21-palacio-do-credor.md) |
| 2026-11-22 | [Minas Corrompidas — O Subsolo da Dívida](./2026-11-22-minas-corrompidas.md) |
| 2026-11-23 | [Ajustes do menu e pré-visualização das fases — Etapa 9.17](./2026-11-23-etapa-9-17-menu-preview-fases.md) |
| 2026-11-24 | [Modernização visual das Minas Corrompidas — Etapa 9.18](./2026-11-24-etapa-9-18-modernizacao-minas-corrompidas.md) |
| 2026-11-25 | [Padronização das imagens de resumo do seletor de fases — Etapa 9.19](./2026-11-25-etapa-9-19-capturas-resumo-fases.md) |
| 2026-11-27 | [A Passagem Esquecida — Etapa 9.20](./2026-11-27-etapa-9-20-passagem-esquecida.md) |
| 2026-11-27 | [Vestíbulo da Catedral de Vigrid — Etapa 9.21](./2026-11-27-etapa-9-21-vestibulo.md) |
| 2026-11-28 | [Identidade visual de criaturas — Etapa 1](./2026-11-28-identidade-visual-criaturas-etapa-1.md) |
| 2026-11-30 | [Nave da Catedral de Vigrid — Etapa 9.22](./2026-11-30-etapa-9-22-nave-iluminacao.md) |
| 2026-11-30 | [Operação de modernização do catálogo](./2026-11-30-operacao-modernizacao-catalogo.md) |
| 2026-11-30 | [Ruas de Vigrid — Etapa 9.23](./2026-11-30-etapa-9-23-ruas-vigrid.md) |
| 2026-11-30 | [Ruínas do Coliseu — Etapa 9.24](./2026-11-30-etapa-9-24-coliseu.md) |
| 2026-11-30 | [Torre do Relógio — Etapa 9.25](./2026-11-30-etapa-9-25-torre-relogio.md) |
| 2026-11-30 | [Inferno, lava e atmosfera — Etapa 9.26](./2026-11-30-etapa-9-26-inferno.md) |
| 2026-11-30 | [Cripta das Bruxas, narrativa ambiental — Etapa 9.27](./2026-11-30-etapa-9-27-cripta-bruxas.md) |
| 2026-11-30 | [Travessia do Limbo — Etapa 9.28](./2026-11-30-etapa-9-28-limbo.md) |
| 2026-11-30 | [Torre de Ithavoll — Etapa 9.29](./2026-11-30-etapa-9-29-ithavoll.md) |
| 2026-11-30 | [Átrio dos Ecos — Etapa 9.30](./2026-11-30-etapa-9-30-atrio-ecos.md) |
| 2026-11-30 | [Galeria Sombria — Etapa 9.31](./2026-11-30-etapa-9-31-galeria-sombria.md) |
| 2026-11-30 | [Santuário Proibido — Etapa 9.32](./2026-11-30-etapa-9-32-santuario-proibido.md) |
| 2026-11-30 | [Consolidação do catálogo — Etapa 9.33](./2026-11-30-etapa-9-33-consolidacao-catalogo.md) |
| 2026-11-30 | [Interface, responsividade e catálogo — Etapa 9.34](./2026-11-30-etapa-9-34-interface-catalogo.md) |
| 2026-11-30 | [Campanha principal reduzida de seis fases](./2026-11-30-campanha-principal-seis-fases.md) |
