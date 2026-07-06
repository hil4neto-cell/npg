# Plano de fotos para o site - usar referência do Engenheiro Natanael Gomes

Objetivo: mapear, por seção do site, quais fotos já existem, quais faltam, qual formato usar e quais prompts podem orientar geração, captação ou busca de imagens.

Observação importante: como o site será voltado principalmente para empresas, as imagens precisam transmitir confiança técnica, obra real, organização, responsabilidade e capacidade de execução. Evitar fotos com aparência genérica de banco de imagens.

Regra destacada: sempre que o prompt citar "Homem da referência", adicionar como referência visual uma foto do Engenheiro Natanael Gomes. O prompt não deve descrever a aparência dele; a referência visual é quem define rosto, corpo e traços pessoais.

Auditoria das imagens geradas: ver `assetx/MAPEAMENTO_E_AUDITORIA_IMAGENS_SITE.md`.

Pasta organizada para uso no site: `assetx/site-imagens-mapeadas`.

---

## Direção geral de imagem

### Estilo recomendado

- Fotografia realista, corporativa e técnica.
- Ambientes de obra, reforma, projeto, visita técnica, estrutura metálica, fachada comercial, unidade institucional e atendimento empresarial.
- Contexto de lugar comum do Nordeste do Brasil: ruas, terrenos, galpões, fachadas comerciais e obras com aparência real, sem luxo artificial.
- Qualidade de câmera DSLR profissional, alta nitidez, profundidade de campo bem controlada e textura real de obra.
- Ângulos profissionais e intencionais, não neutros: diagonais leves, linhas de fuga, planos médios, contraplongée sutil em estruturas e enquadramentos com presença.
- Iluminação profissional, com sombras bonitas e cinematográficas. Preferir luz lateral, fim de tarde, entrada de luz por vãos, contraste controlado e atmosfera técnica.
- Paleta visual baseada em concreto, aço, branco, cinza, preto, vidro, madeira e pequenos pontos de vermelho apenas quando fizer sentido.
- Evitar fotos muito coloridas, muito publicitárias ou com cara de construtora de luxo residencial.

### Fotos já existentes em assetx

As fotos abaixo já existem e devem ser priorizadas antes de criar novas imagens:

- `imagem1.jpg` e `imagem1(outro angulo).jpg`: projeto comercial moderno, fachada/volume arquitetônico.
- `imagem2.png`: obra com estrutura metálica e vão livre, boa para execução, estrutura e autoridade técnica.
- `imagem3.png`: almoxarifado em execução, boa para obra em andamento e acompanhamento técnico.
- `imagem4.png`: fachada da Igreja Presbiteriana de Barreirinhas, boa para portfólio de fachada/institucional.
- `imagem5.png`: reforma de unidade da AGED em Santa Rita, boa para reforma e unidade institucional.
- `site-imagens-mapeadas/12-contato-atendimento-tecnico-4x5.png`: atendimento técnico para a seção Contato.

Não criar prompt para substituir uma foto que já existe, a menos que seja para uma cena que ainda não está representada: engenheiro real, regularização, artigos ou vídeo de fundo.

### Mapa decidido de imagens no site

Esta é a decisão de uso para a primeira versão do site. O site não deve usar carrossel em nenhuma seção:

- Hero: vídeo institucional horizontal 16:9 como camada de fundo, com película branca/dessaturada por cima. Usar `assetx/videos/video-fundo-institucional-npg-web.mp4`; o pôster `assetx/videos/video-fundo-institucional-npg-poster.jpg` fica como fallback do próprio vídeo.
- Soluções: grid de cards, cada imagem em 4:3.
- Diferenciais: 1 imagem lateral de autoridade, vertical 4:5.
- Portfólio: grid de cases, cada capa em 4:3 usando fotos reais existentes.
- Clientes/segmentos: bloco de segmentos em grid 4:3 usando imagens reais existentes. Se houver logos autorizados, eles entram como prova social acima ou abaixo dos segmentos.
- Sobre: 1 foto humana real, vertical 4:5.
- Artigos: thumbnails em 16:9.
- Contato: 1 imagem lateral de atendimento técnico, vertical 4:5.
- Rodapé: sem imagem.

### Uso da foto do engenheiro

Sim, vale usar foto real do engenheiro, principalmente em:

- Seção "Sobre".
- Seção "Por que escolher a NPG".
- Seção "Contato".
- Apenas em fotos/seções específicas. O vídeo de fundo atual não deve depender da presença do engenheiro.

Nome do profissional: Engenheiro Natanael Gomes.

Recomendação: quando o prompt precisar citar o engenheiro, usar sempre a expressão "Homem da referência". Não descrever aparência, idade, cabelo, pele, corpo ou traços pessoais, porque a foto de referência será enviada depois.

Se não houver foto de referência, usar enquadramentos sem rosto em destaque: costas, lateral, mãos com projeto, capacete, prancheta ou tablet. Não gerar uma pessoa fictícia para representar o Natanael.

---

## 1. Header

### O que precisa

Não precisa de foto. O header deve usar logo, navegação e botão de contato.

### Uso no site e aspecto decidido

Sem imagem de fundo.

### Prompt

Não aplicável.

---

## 2. Hero / primeira dobra

### O que falta

Já existem imagens fortes de portfólio, mas ainda falta a imagem ideal de abertura com presença humana/técnica. A melhor opção atual para uso provisório é `imagem2.png` ou `imagem3.png`, porque mostram obra real e estrutura. Para a versão mais forte, captar ou gerar uma cena com o Homem da referência em contexto de obra.

### Recomendação

Usar uma imagem horizontal de obra comercial, industrial ou visita técnica em andamento. Deve transmitir empresa séria, engenharia presente e capacidade de execução. O Homem da referência pode aparecer como parte da cena: olhando projeto, acompanhando obra, conversando com equipe ou inspecionando estrutura.

### Uso no site e aspecto decidido

Imagem única de abertura do site, horizontal 16:9. No layout, ela pode ocupar largura total com recorte por `cover`, mas o arquivo-base deve ser 16:9 para preservar flexibilidade.

### Prompt isolado

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista horizontal de uma obra comercial ou industrial em andamento em um lugar comum do Nordeste do Brasil, com o Homem da referência atuando como engenheiro responsável, analisando uma planta técnica em prancheta ou tablet, estrutura de concreto e aço ao fundo, equipe trabalhando de forma organizada em segundo plano, sensação de responsabilidade técnica e confiança, qualidade de câmera DSLR profissional, ângulo profissional com linhas de fuga e profundidade, iluminação cinematográfica de fim de tarde com sombras bonitas, cores sóbrias de concreto, aço, branco e cinza, composição ampla com espaço livre para texto no lado esquerdo, sem logos, sem textos legíveis, sem aparência de banco de imagens, estilo documental corporativo premium, alta nitidez, aspect ratio 16:9.
```

---

## 3. Soluções para empresas

### O que falta

Parte das soluções já pode usar imagens existentes. Ainda faltam imagens específicas apenas se quisermos variações futuras; para a primeira versão, regularização, construções financiadas e planejamento/projetos em mesa já estão cobertos pelas imagens mapeadas.

### Recomendação

Usar cards com fotos por serviço. Para serviços já representados em `assetx`, priorizar fotos reais:

- Execução de obras: usar `imagem2.png` ou `imagem3.png`.
- Reformas e adequações: usar `imagem5.png`.
- Projetos/fachadas: usar `imagem1.jpg`, `imagem1(outro angulo).jpg` ou `imagem4.png`.

Criar/captar novas fotos apenas se surgirem novas páginas de serviço ou variações futuras.

### Uso no site e aspecto decidido

Grid fixo de cards de soluções, sem carrossel. Todas as imagens desta seção devem ser horizontais 4:3 para manter ritmo visual e leitura rápida.

### Execução de obras

Usar foto existente: `imagem2.png` ou `imagem3.png`.

### Reformas comerciais, industriais e institucionais

Usar foto existente: `imagem5.png`.

### Prompt isolado - Projetos estruturais e complementares

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista de mesa técnica de engenharia em escritório simples e profissional no Nordeste do Brasil, com plantas estruturais, detalhes de projeto, notebook, trena, calculadora, capacete e caneta, o Homem da referência aparecendo parcialmente pelas mãos ou lateral enquanto analisa o material, qualidade de câmera DSLR profissional, ângulo profissional em diagonal com profundidade de campo curta, iluminação lateral cinematográfica com sombras elegantes sobre os papéis, foco em planejamento, precisão e documentação, sem textos legíveis nos papéis, sem logos, aspect ratio 4:3.
```

### Prompt isolado - Regularização de imóveis

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista de regularização de imóvel comercial em um lugar comum do Nordeste do Brasil, com o Homem da referência revisando documentos e plantas técnicas sobre uma mesa, fachada ou obra desfocada ao fundo, prancheta, formulários, carimbo técnico genérico e notebook, qualidade de câmera DSLR profissional, ângulo profissional levemente lateral, iluminação cinematográfica com sombra bonita entrando pela janela, atmosfera de segurança documental e orientação profissional, sem dados pessoais, sem textos legíveis, sem logos, aspect ratio 4:3.
```

### Prompt isolado - Construções financiadas

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista de terreno urbano comum no Nordeste do Brasil com início de obra residencial, o Homem da referência apresentando uma planta para cliente pessoa física, clima de orientação técnica e realização planejada, terreno limpo, materiais organizados, qualidade de câmera DSLR profissional, ângulo profissional baixo e levemente diagonal valorizando terreno e céu, iluminação de fim de tarde com sombras cinematográficas, tons neutros de concreto, areia, branco e aço, sem exagero emocional, sem logos, sem texto, aspect ratio 4:3.
```

---

## 4. Por que escolher a NPG

### O que falta

Falta uma foto institucional forte de autoridade com o Homem da referência ou equipe. As imagens atuais mostram obras, mas não mostram claramente a liderança técnica.

### Recomendação

Esta é uma das melhores seções para usar foto real do engenheiro. A imagem deve passar presença técnica, não vaidade. Pode ser o Homem da referência em obra, com projeto na mão, ou uma foto da equipe em visita técnica.

### Uso no site e aspecto decidido

Imagem lateral de autoridade, vertical 4:5. Esta seção não deve usar galeria; a força vem de uma foto humana/técnica única.

### Prompt isolado

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Retrato ambiental realista do Homem da referência em uma obra comercial em um lugar comum do Nordeste do Brasil, segurando planta técnica ou tablet e observando a estrutura em construção, postura de liderança técnica, fundo com pilares, concreto e equipe desfocada, qualidade de câmera DSLR profissional, ângulo profissional em leve contraplongée para transmitir autoridade sem exagero, iluminação profissional lateral com sombras cinematográficas, estética corporativa sóbria, sem sorriso publicitário exagerado, sem logos, sem texto, aspect ratio 4:5.
```

Nota: usar foto de referência do engenheiro. Não descrever aparência e não gerar rosto fictício.

---

## 5. Portfólio / Obras realizadas

### O que já temos

Temos imagens suficientes para uma primeira versão de portfólio:

- Projeto comercial moderno.
- Obra com estrutura metálica em Santa Inês.
- Almoxarifado em execução.
- Fachada da Igreja Presbiteriana de Barreirinhas.
- Reforma de unidade da AGED em Santa Rita.

### O que falta

Não falta imagem para começar. O que falta é padronizar recortes, títulos, categorias, localizações e textos de desafio, solução e resultado.

### Recomendação

Usar as fotos reais já existentes como prioridade. Se alguma imagem não tiver informação suficiente, assumir como case simulado para validação interna, sem publicar afirmações técnicas não confirmadas.

### Uso no site e aspecto decidido

Grid de cases, sem carrossel. Cada capa deve ser recortada em 4:3. Se existir página de detalhe no futuro, a imagem principal do case pode usar 16:9, mas a primeira versão do site deve usar cards 4:3.

### Prompt

Não criar nova imagem para substituir o portfólio neste momento. Usar as fotos reais existentes.

---

## 6. Clientes e segmentos atendidos

### O que falta

Faltam logos autorizados de clientes e depoimentos. Como prova visual de segmentos, já existem algumas imagens úteis: `imagem1.jpg`, `imagem4.png` e `imagem5.png`.

### Recomendação

Se houver autorização, usar logos reais. Se não houver, não criar logos falsos. Melhor representar segmentos com as imagens reais existentes: loja/projeto comercial, unidade institucional, fachada institucional e obra corporativa. Criar imagem nova apenas se faltar uma cena industrial clara.

### Uso no site e aspecto decidido

- Se for grid de logos: sem foto, apenas logos em SVG/PNG.
- Se for segmentos sem logos: grid de cards 4:3 usando imagens reais existentes.
- Se faltar representação industrial: criar uma única imagem banner 16:9 para complementar essa seção.

### Prompt isolado

```text
Fotografia realista horizontal de um galpão ou área industrial em um lugar comum do Nordeste do Brasil, com estrutura metálica, piso operacional, vãos amplos e ambiente organizado, sem marcas e sem logos, sem pessoas identificáveis em destaque, qualidade de câmera DSLR profissional, ângulo profissional com linhas de fuga valorizando escala, iluminação lateral cinematográfica com sombras bonitas, cores neutras de aço, concreto e branco, sensação de atendimento corporativo regional, aspect ratio 16:9.
```

Nota: usar este prompt apenas se quisermos complementar o segmento industrial. Para loja, fachada e unidade institucional, já existem fotos em `assetx`.

---

## 7. Sobre a NPG

### O que falta

Falta uma foto humana real: fundador, responsável técnico ou equipe. As fotos atuais são boas para obra e portfólio, mas não humanizam a empresa.

### Recomendação

Usar foto real do Homem da referência aqui. Esta seção precisa criar confiança e proximidade. O texto pode ser institucional, mas a foto deve humanizar.

### Uso no site e aspecto decidido

Imagem lateral humana, vertical 4:5. Não usar montagem ou múltiplas fotos nesta seção.

### Prompt isolado para orientar captação real

Referência necessária: usar o próprio Engenheiro Natanael Gomes na captação. Se for geração/edição, adicionar foto dele como referência do "Homem da referência".

```text
Foto institucional real do Homem da referência em uma obra ou ambiente técnico comum do Nordeste do Brasil, segurando uma planta ou tablet, fundo com obra real levemente desfocado, postura segura e natural de liderança técnica, qualidade de câmera DSLR profissional, ângulo profissional levemente lateral, iluminação profissional com sombra cinematográfica suave no rosto e no fundo, sem pose exagerada, sem filtros fortes, sem logos, aspect ratio 4:5.
```

Nota: aqui a prioridade é captação real, não imagem gerada.

---

## 8. Artigos / Conteúdos técnicos

### O que falta

Faltam thumbnails para artigos. Como artigos são autoridade, as imagens precisam parecer técnicas e úteis, não decorativas. Algumas fotos existentes podem ser reaproveitadas em artigos sobre portfólio, mas os temas educativos pedem imagens mais específicas.

### Recomendação

Criar uma linha visual padronizada para thumbnails: fotografia técnica, pouco texto ou nenhum texto dentro da imagem, tons neutros, foco em obra, projeto, documentação e acompanhamento.

### Uso no site e aspecto decidido

Grid de artigos, sem carrossel. Todas as thumbnails devem ser horizontais 16:9.

### Prompt isolado - Reforma comercial

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista horizontal de reforma comercial em andamento em um lugar comum do Nordeste do Brasil, ambiente de loja ou escritório com piso protegido, paredes em adequação, ferramentas organizadas, o Homem da referência conferindo detalhes com equipe, sensação de planejamento e prevenção de problemas, qualidade de câmera DSLR profissional, ângulo profissional diagonal com profundidade, iluminação cinematográfica com sombras bonitas entrando por abertura lateral, cores neutras, sem logos, sem texto, aspect ratio 16:9.
```

### Prompt isolado - Acompanhamento técnico

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista horizontal do Homem da referência acompanhando obra com tablet e planta técnica, apontando detalhes para equipe de execução, estrutura de concreto e instalações ao fundo, contexto comum do Nordeste do Brasil, foco em controle técnico, segurança e tomada de decisão, qualidade de câmera DSLR profissional, ângulo profissional em linha de fuga, iluminação profissional lateral com sombras cinematográficas, sem logos, sem texto, aspect ratio 16:9.
```

### Prompt isolado - Regularização de imóveis comerciais

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista horizontal de documentos técnicos, plantas de imóvel comercial e fachada desfocada ao fundo em um lugar comum do Nordeste do Brasil, o Homem da referência revisando papéis com caneta e notebook, sensação de regularização, organização e segurança documental, qualidade de câmera DSLR profissional, ângulo profissional próximo com profundidade de campo curta, iluminação cinematográfica lateral com sombras bonitas sobre a mesa, sem informações legíveis, sem logos, aspect ratio 16:9.
```

### Prompt isolado - Projeto estrutural

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista horizontal de detalhe estrutural com vigas, pilares e planta técnica em primeiro plano, o Homem da referência analisando o projeto, atmosfera de cálculo, precisão e segurança da obra, contexto comum do Nordeste do Brasil, qualidade de câmera DSLR profissional, ângulo profissional baixo valorizando linhas estruturais, iluminação profissional com sombra cinematográfica e contraste controlado, tons de concreto, aço e branco, sem logos, sem texto, aspect ratio 16:9.
```

---

## 9. Contato

### O que temos

A seção de contato já tem imagem lateral 4:5 mapeada em `assetx/site-imagens-mapeadas/12-contato-atendimento-tecnico-4x5.png`.

### Recomendação

Usar a foto de atendimento técnico com Homem da referência conversando com cliente em mesa de projeto. Ela mantém confiança até o final da página sem deixar o formulário pesado.

### Uso no site e aspecto decidido

Imagem lateral de atendimento técnico, vertical 4:5. O formulário deve continuar simples, mas a foto entra para manter confiança até o final da página.

### Prompt isolado

Prompt original já atendido pela imagem `12-contato-atendimento-tecnico-4x5.png`. Manter abaixo apenas como referência histórica para variações futuras.

Referência necessária: adicionar foto do Engenheiro Natanael Gomes como referência do "Homem da referência".

```text
Fotografia realista de atendimento técnico em engenharia em um lugar comum do Nordeste do Brasil, Homem da referência conversando com cliente empresarial em obra ou escritório técnico, planta aberta sobre mesa ou tablet, postura consultiva e profissional, clima de confiança e solução, qualidade de câmera DSLR profissional, ângulo profissional lateral como cena observada, iluminação cinematográfica suave com sombras bonitas, sem logos, sem texto, sem pessoas olhando diretamente para a câmera, cores neutras, aspect ratio 4:5.
```

---

## 10. Rodapé

### O que precisa

Não precisa de foto. O rodapé deve ser limpo, com contato, Instagram, e-mail, WhatsApp, sede e área de atendimento.

### Uso no site e aspecto decidido

Sem imagem. Caso queira textura, usar fundo neutro ou detalhe sutil de concreto, mas não é necessário.

### Prompt

Não aplicável.

---

## Vídeo persistente de fundo

### Asset definido

Arquivo mapeado:

- vídeo web: `assetx/videos/video-fundo-institucional-npg-web.mp4`
- pôster/fallback: `assetx/videos/video-fundo-institucional-npg-poster.jpg`
- matriz original preservada: `assetx/videos/video-fundo-institucional-npg-1m43s.mp4`
- duração: 1m43s
- duração técnica: 103,46 segundos
- tamanho aproximado: 66 MB

O arquivo original era `asset3.mp4` e foi movido da pasta do Premiere para o projeto.

### Recomendação

A ideia funciona bem se o vídeo for tratado como apoio visual, não como peça principal competindo com o texto. Ele deve reforçar autoridade, ritmo e presença técnica.

Direção recomendada:

- Vídeo em preto e branco ou bem dessaturado.
- Opacidade baixa.
- Movimento lento.
- Sem áudio.
- Manter a duração original de 1m43s.
- Cenas de obra, estrutura, projeto, detalhes de execução ou visita técnica.
- Não depender da presença do Engenheiro Natanael Gomes nesse vídeo.
- Evitar vídeo com muita movimentação atrás de texto.
- Em mobile, considerar trocar por frame estático para preservar desempenho.
- Respeitar preferência de redução de movimento do usuário.

### Uso no site e aspecto decidido

- Vídeo base horizontal 16:9.
- No site, aplicar como fundo com `cover`, baixa opacidade e overlay neutro.
- No mobile, usar frame estático ou trecho 16:9 recortado; não produzir uma segunda versão agora.
- Exportação futura opcional: gerar WebM otimizado e/ou versão comprimida para performance.

---

## Design system definido

### Observação atualizada

O design system de marca foi localizado, analisado e copiado para `assetx/design-system`. A direção completa está em `assetx/DIRECAO_DESIGN_SYSTEM_SITE.md`.

### Recomendação de uso

As fotos e vídeos devem acompanhar a direção definida:

- Base visual em branco, cinza, grafite, concreto, aço e preto.
- Vermelho como acento pontual, não como cor dominante.
- Evitar que o site fique "vermelho e branco demais".
- Usar as fotos para trazer percepção de engenharia real, obra e autoridade técnica.
- Usar o logo oficial `assetx/design-system/assets/npg-logo-red.svg`.
