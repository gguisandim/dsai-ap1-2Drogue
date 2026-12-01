# Criaturas comuns do Umbra Trail

Este diretório reúne as folhas de sprites autorais da primeira etapa de
identidade visual de criaturas. Cada PNG usa a grade já consumida pelo runtime:
512×342 px, quatro colunas por três linhas, células de 128×114 px.

- linha 1, quadros 0–3: movimento e pose parada;
- linha 2, quadros 4–7: antecipação, ataque e recuperação;
- linha 3, quadros 8–11: dano e recuperação.

As imagens foram geradas para o projeto com OpenAI ImageGen a partir das folhas
legadas somente como referência de grade e pose. O conteúdo foi redesenhado com
direção artística própria e reduzido localmente com alpha preservado e
reamostragem por vizinho mais próximo. Não incorpora arte de terceiros nem
substitui os originais em `src/assets/animations/` e `src/assets/puny/`.

| Arquivo | Papel | Região | SHA-256 |
|---|---|---|---|
| `floresta/raiz-cipo.png` | corpo a corpo | Floresta das Raízes | `970a0673cbc13e641e64faa127aad7a5af3665bad91ac4c4f30ffb1ed9a70707` |
| `floresta/raiz-broto.png` | distância | Floresta das Raízes | `1508b2213e90b43bca0830e2c94356c804d00e1da9de88649f18597fbacb6430` |
| `igapo/igapo-afogado.png` | corpo a corpo | Igapó das Memórias | `8d2613e72d5992abac01023b2e93e97c7ef0f203fd073e49d9459612724e6ff7` |
| `igapo/igapo-lanternario.png` | distância | Igapó das Memórias | `969e23e06823e2f7edd910c83f28f989a3604023a8f9d89e1f22d23089b18131` |
| `coracao/coracao-estilhado.png` | corpo a corpo | Coração Corrompido | `02f39cf5a58064b6cd77419c0bb4f264ced0e9c90feff22c3566f908ed890625` |
| `coracao/coracao-oraculo.png` | distância | Coração Corrompido | `1877291c0fe8dfc7b6df7044f88d1e8c1da0d6ec4e8da88348460fcdab5fe7e7` |

Metadados executáveis, texture keys e animações ficam em
`src/presentation/assets/creatureAssetCatalog.ts`.
