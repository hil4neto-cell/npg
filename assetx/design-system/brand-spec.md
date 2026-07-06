# NPG Engenharia — brand spec

Sistema atualizado a partir do manual visual enviado. A marca deve girar em torno de vermelho e branco: branco/neutros dominam a composicao, grafite sustenta leitura e o vermelho NPG aparece como ponto de energia.

## Tokens principais

```css
:root {
  --bg: oklch(100.0% 0.000 89.9);      /* Branco #FFFFFF */
  --surface: oklch(97.9% 0.003 264.5); /* Neve #F7F8FA */
  --fg: oklch(18.3% 0.010 276.4);      /* Grafite #111217 */
  --muted: oklch(30.9% 0.054 249.0);   /* Azul aco #19324A */
  --border: oklch(89.9% 0.013 262.4);  /* Prata frio #D9DEE7 */
  --accent: oklch(62.1% 0.254 28.8);   /* Vermelho NPG #FB0007 */
}
```

## Apoios

- `#750006` Vinho profundo: estados ativos, contraste do vermelho e fundos especiais.
- `#D7C8A6` Areia suave: detalhe institucional discreto, sem competir com o vermelho.

## Logo

- Primary SVG: `assets/npg-logo-red.svg`.
- Raster fallback: `assets/npg-logo-red.png`.
- A marca oficial e o simbolo NPG em vermelho `#FB0007`; nao redesenhar, contornar, aplicar gradiente ou distorcer.
- Usar sobre branco, neve ou areas de grafite com contraste controlado, sempre com respiro generoso.

## Tipografia

- Display: IBM Plex Sans Condensed em 700 ou 800; fallbacks Montserrat, Inter Display, Inter, system-ui, -apple-system, Segoe UI, Helvetica Neue, Arial, sans-serif.
- Body: IBM Plex Sans em 400, 500, 600 ou 700; fallbacks Inter, Roboto, Lato, system-ui, -apple-system, Segoe UI, Helvetica Neue, Arial, sans-serif.
- Mono: SFMono-Regular, Consolas, Liberation Mono, Menlo, Courier, monospace.

## Postura de layout

- Proporcao recomendada: cerca de 60% branco/neutros, 25% grafite e 10% vermelho.
- Usar vermelho em chamadas primarias, foco, marcadores e cortes de energia; nao usar como banho de cor em todo o layout.
- Priorizar contraste, respiro, superficies limpas e blocos geometricos.
- Preferir cortes diagonais e bordas de 1px; cantos seguem raio de 8px.
- Evitar fundos poluidos, sombra pesada, contorno/gradiente no logo e excesso de elementos decorativos.
