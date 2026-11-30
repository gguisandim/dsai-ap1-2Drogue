# Operação de modernização do catálogo — Etapas 9.23 em diante

A base homologada pelo usuário é `f10163b`. O inventário e o checklist
versionado em [modernização do catálogo](../docs/modernizacao-catalogo.md)
seguem a ordem empregada por `StageSelectScene`, por capítulo e ID.

- Cada entrega tem SPEC e implementação em commits separados na `main`.
  A publicação exige testes dirigidos, suíte completa, gates, build,
  auditoria de segredos, diff e validação do Pages. O commit efetivamente
  servido e as capturas comparativas devem ser registrados.
- Cada apresentação mantém sua geometria, colisões, encontros, saídas,
  áudio existente e adversários, incluindo dados e visuais. Áudio ambiental
  aditivo pode ser integrado conforme o contrato individual da etapa.
- A operação usa o catálogo dinâmico, os formatos legados públicos,
  `StageVisualRegistry`, `StageMapRenderer`, a composição determinística,
  o World Lab e a ferramenta de captura. A expansão segue consumidores
  concretos. A faixa de LOC orienta escala e fica subordinada à utilidade.
- O resumo de cada fase continua sendo uma captura Phaser real de 460 × 250.
  As medições comparam condições equivalentes e identificam métricas
  indisponíveis. Aprovação visual humana exige manifestação explícita.

O fechamento da operação verifica o catálogo completo, reutilização,
recursos descartados e isolamentos entre fases.
