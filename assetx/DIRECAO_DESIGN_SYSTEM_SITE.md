# Direção de design system para o site - NPG Engenharia

Fonte analisada:

`/Users/hil/Library/Application Support/Open Design/namespaces/release-stable/data/projects/brand-npg-engenharia-bc33f7`

Arquivos copiados para o projeto:

- `assetx/design-system/assets/npg-logo-red.svg`
- `assetx/design-system/assets/npg-logo-red.png`
- `assetx/design-system/brand.json`
- `assetx/design-system/brand-spec.md`
- `assetx/design-system/DESIGN.md`
- `assetx/design-system/system/variables.css`
- `assetx/design-system/system/variables.dark.css`
- `assetx/design-system/fonts/`

---

## Decisão geral

O design system está alinhado com o posicionamento que definimos para o site. Ele ajuda a tirar a marca de um visual apenas "vermelho e branco" e leva para uma presença mais técnica, limpa e institucional.

A direção recomendada para o site é:

- base clara, com muito branco e neve;
- grafite para contraste, títulos fortes e áreas de impacto;
- vermelho NPG como ponto de energia, não como cor dominante;
- azul-aço como apoio técnico em tags, chips e microinformações;
- bordas finas, superfícies limpas, raio de 8px e grid de 8px;
- cortes diagonais discretos como gesto visual da marca;
- imagens reais e técnicas como principal força visual.

---

## Tokens principais

```css
--bg: #ffffff;
--surface: #f7f8fa;
--fg: #111217;
--muted: #19324a;
--border: #d9dee7;
--accent: #fb0007;
```

Uso recomendado:

- `#ffffff`: fundo principal.
- `#f7f8fa`: faixas secundárias, cards e áreas técnicas.
- `#111217`: textos fortes, rodapé e blocos de alto contraste.
- `#fb0007`: botões principais, estados de foco, detalhes diagonais e marcadores.
- `#19324a`: tags técnicas, informações de localização, categorias e apoio institucional.
- `#d9dee7`: bordas, divisórias e molduras discretas.

Proporção visual:

- 60% branco/neutros;
- 25% grafite;
- 10% vermelho;
- 5% azul-aço/prata/apoios.

---

## Tipografia

Display:

```css
IBM Plex Sans Condensed, Montserrat, Inter Display, Inter, system-ui
```

Uso:

- H1, títulos de seção, números de autoridade e chamadas fortes.
- Peso 700 ou 800.
- Aparência técnica e firme, sem parecer startup.

Corpo/UI:

```css
IBM Plex Sans, Inter, Roboto, Lato, system-ui
```

Uso:

- Parágrafos, botões, menus, formulários, cards, legendas e depoimentos.
- Pesos 400, 500, 600 e 700.

Recomendação:

Usar fontes locais copiadas em `assetx/design-system/fonts/` quando o site for construído.

---

## Regra de marca

O cliente observou que a marca de referência possui o descritor `ENGENHARIA E CONSTRUÇÕES` em cinza abaixo de `NPG`.

Referência salva:

- `assetx/referencia-logo-completo-com-descritor-cinza.png`

A decisão não é incorporar esse descritor de forma obrigatória em todos os usos da marca. A regra correta é trabalhar com duas situações:

### Versão reduzida

Usar apenas `NPG` quando o espaço for pequeno ou funcional:

- favicon;
- avatar;
- marca d'água sutil;
- loader;
- indicadores de interface;
- ícones compactos;
- áreas onde o descritor ficaria ilegível.

### Versão completa

Usar `NPG` com `ENGENHARIA E CONSTRUÇÕES` em cinza quando houver espaço e intenção institucional:

- header em desktop, se a largura permitir;
- hero institucional;
- rodapé;
- propostas comerciais;
- materiais de apresentação;
- áreas em que a marca precisa ser lida com clareza.

Regras visuais:

- `NPG` permanece vermelho.
- `ENGENHARIA E CONSTRUÇÕES` deve entrar em cinza técnico/grafite, não em vermelho.
- Não distorcer, contornar, inclinar ou aplicar gradiente na marca.
- Se for criada uma versão SVG completa, ela deve ser tratada como variação controlada, não como substituição universal do símbolo `NPG`.
- Em mobile, preferir a versão reduzida no header caso a versão completa comprometa leitura, altura ou respiro.

---

## Regra de ícones SVG

Família recomendada:

- `Tabler Icons`
- fonte: https://tabler.io/icons

Motivo:

- cobre ícones de interface, contato, localização, construção, documentação, serviços e marcas;
- inclui ícones para WhatsApp e Instagram dentro da mesma linguagem visual;
- mantém boa coerência com a direção técnica, limpa e angular da NPG;
- trabalha bem com SVG inline, sprite, imagem ou componente.

Uso visual:

- estilo outline;
- grid base 24x24;
- stroke padrão 2px;
- cor herdada do texto ou do botão;
- vermelho apenas em CTAs, estados de foco e detalhes de conversão;
- grafite e azul-aço como cores principais de ícone.

Alternativa:

- usar `Simple Icons` apenas para WhatsApp e Instagram se for necessária maior fidelidade aos símbolos oficiais dessas marcas.

Não fazer:

- misturar outline com filled sem critério;
- usar ícones coloridos demais;
- usar uma família para cada seção;
- usar ícones decorativos em excesso.

---

## Aplicação por seção

### Header

Usar fundo branco ou branco com leve transparência ao rolar.

Elementos:

- marca completa `NPG + ENGENHARIA E CONSTRUÇÕES` em desktop quando houver espaço;
- versão reduzida `NPG` em mobile, favicon e indicadores compactos;
- menu em grafite;
- botão principal vermelho;
- borda inferior 1px em prata frio.

Não usar header escuro como padrão. O escuro pode aparecer apenas sobre hero se a imagem exigir.

### Hero

Usar imagem `assetx/site-imagens-mapeadas/01-hero-abertura-engenheiro-obra-16x9.png` com overlay grafite discreto para leitura.

Direção visual:

- H1 em IBM Plex Sans Condensed;
- CTA primário vermelho;
- CTA secundário claro com borda prata ou texto branco, dependendo do fundo;
- detalhe diagonal vermelho pequeno, sem tomar a tela;
- tags curtas como "Sede em São Luís" e "Maranhão, Pará e Piauí".

### Soluções

Grid de cards, sem carrossel.

Direção visual:

- cards brancos ou neve;
- borda 1px prata frio;
- raio 8px;
- imagem 4:3 no topo;
- categoria/tag em azul-aço ou vermelho suave;
- título forte e texto curto;
- botão/link textual discreto.

### Diferenciais

Seção com fundo grafite ou neve.

Recomendação:

- usar imagem vertical `02-diferenciais-autoridade-engenheiro-4x5.png`;
- apresentar os diferenciais como lista técnica;
- usar marcadores ou números em vermelho NPG;
- evitar ícones decorativos demais.

### Portfólio

Usar fotos reais do cliente como prioridade.

Direção visual:

- grid de cases em cards 4:3;
- cada card com categoria, localização e título;
- ao abrir/detalhar, usar estrutura "desafio, solução e resultado";
- não transformar portfólio em galeria solta.

### Clientes e depoimentos

A seção pode ter dois níveis:

1. Segmentos atendidos: empresas, lojas, indústrias, comércios, unidades institucionais.
2. Depoimentos: cards de prova social, depois substituídos por depoimentos reais coletados.

Direção visual:

- fundo branco ou neve;
- cards com borda fina;
- aspas ou detalhe vermelho muito discreto;
- nome/cargo em grafite;
- segmento em azul-aço.

Importante:

Não publicar depoimentos sem validação real.

### Sobre

Usar imagem `03-sobre-engenheiro-natanael-4x5.png`, validando com Natanael.

Direção visual:

- texto institucional curto;
- foto humana vertical;
- assinatura visual discreta com "Engenheiro Natanael Gomes";
- não parecer biografia extensa.

### Artigos

Grid de artigos 16:9.

Direção visual:

- thumbnails técnicas;
- tags de tema em azul-aço;
- títulos diretos;
- data pode ser omitida se não houver rotina editorial real;
- foco em autoridade, não blog genérico.

### Contato

Usar `12-contato-atendimento-tecnico-4x5.png`.

Direção visual:

- formulário simples;
- campos com borda prata, raio 8px e foco vermelho;
- botão principal vermelho;
- WhatsApp como ação principal;
- email e Instagram como apoio.

### Rodapé

Usar fundo grafite.

Elementos:

- marca completa sempre que houver largura suficiente;
- versão reduzida apenas se o rodapé ficar compacto demais em mobile;
- sede em São Luís/MA;
- atendimento Maranhão, Pará e Piauí;
- WhatsApp, Instagram e email;
- links principais.

---

## Componentes a reaproveitar do kit

### Botões

- Primário: fundo vermelho `#fb0007`, texto branco.
- Secundário: fundo branco, borda prata, texto grafite.
- Link: texto vermelho, sem fundo.

Altura:

- padrão: 40px;
- hero/CTA principal: 48px ou 52px se o layout pedir mais presença.

### Cards

- fundo branco ou neve;
- borda 1px;
- raio 8px;
- sombra mínima ou nenhuma;
- usar imagem como conteúdo, não como decoração.

### Formulários

- campos simples;
- borda 1px prata;
- foco vermelho;
- labels claros;
- evitar formulário longo demais.

### Tags/chips

- usar azul-aço para categorias técnicas;
- usar vermelho suave apenas em destaques principais;
- evitar excesso de chips coloridos.

---

## O que muda no nosso plano atual

O plano textual e as imagens continuam válidos. O design system muda principalmente a forma de apresentar:

- o site deve ficar mais técnico e limpo, não "construtora premium";
- o vermelho entra como energia e conversão, não como fundo dominante;
- os cards precisam parecer ferramentas de leitura, não peças decorativas;
- os depoimentos devem parecer prova social corporativa, com card sóbrio;
- o vídeo de fundo deve ficar dessaturado e subordinado à interface;
- a marca deve respeitar a regra de uso reduzido/completo, com descritor cinza quando houver espaço.

---

## Pendências de design

- Produzir ou validar uma variação vetorial completa `NPG + ENGENHARIA E CONSTRUÇÕES` com descritor cinza para uso institucional.
- Decidir se o site terá versão escura apenas em hero/rodapé ou também em seções intermediárias.
- Definir se as fontes IBM Plex serão servidas localmente ou via Google Fonts.
- Criar tokens finais em CSS quando o site começar a ser construído.
- Validar depoimentos reais antes da publicação.
