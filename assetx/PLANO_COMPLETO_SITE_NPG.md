# Plano completo do site - NPG Engenharia

Este plano organiza a estrutura completa do site antes da construção visual ou técnica.

Objetivo central: atrair empresas e clientes corporativos que precisam de engenharia, obras, reformas, projetos e regularizações com confiança técnica.

Público prioritário: empresas, indústrias, lojas, comércios, unidades institucionais e clientes corporativos no Maranhão, Pará e Piauí.

---

## Regra principal: webresponsivo

Todo o site deve ser pensado como webresponsivo desde o início.

Isso significa que nenhuma seção deve ser criada apenas para desktop e depois "adaptada" para mobile. Cada bloco precisa ter comportamento próprio em desktop, tablet e celular.

Regras práticas:

- Mobile deve ser tratado como experiência principal de conversão.
- Textos precisam quebrar bem em telas pequenas.
- Botões precisam ter área confortável de toque.
- Cards devem virar coluna única no mobile.
- Menus devem funcionar sem depender de hover.
- Vídeos devem ter fallback estático no mobile.
- Imagens precisam manter corte intencional em todos os formatos.
- O WhatsApp deve estar sempre fácil de acessar no celular.
- Nenhum texto importante deve ficar preso dentro de imagem.
- O layout deve ser modular, para permitir remover, trocar ou expandir seções sem quebrar o site.

Breakpoints recomendados:

- Mobile: até 767px.
- Tablet: 768px a 1023px.
- Desktop: 1024px acima.
- Desktop amplo: 1440px acima.

---

## Direção de marca

A marca deve ter duas formas de uso.

Versão reduzida:

- usar apenas `NPG`;
- indicada para favicon, avatar, indicadores, marca d'água, loader, ícones compactos e header mobile quando a largura for pequena.

Versão completa:

- usar `NPG` com `ENGENHARIA E CONSTRUÇÕES` em cinza;
- indicada para header desktop, hero institucional, rodapé, propostas e materiais comerciais.

Referência visual:

- `assetx/referencia-logo-completo-com-descritor-cinza.png`

Regra importante: o descritor não deve ser incorporado de forma obrigatória em todos os usos da marca. Ele é uma variação institucional para momentos em que há espaço e leitura.

---

## Ícones e fonte

Ícones:

- usar `Tabler Icons` como família principal de SVG;
- usar estilo outline, 24x24, stroke 2px;
- usar WhatsApp e Instagram da própria família para manter unidade visual;
- considerar `Simple Icons` apenas se for necessária fidelidade maior às marcas sociais;
- não misturar famílias, pesos e estilos sem critério.

Fonte:

- usar `IBM Plex Sans` para texto e interface;
- usar `IBM Plex Sans Condensed` para títulos e chamadas fortes;
- as fontes já existem em `assetx/design-system/fonts/`;
- antes da build, validar/substituir os arquivos locais por subsets Latin/Português completos;
- confirmar se será necessário adicionar `IBM Plex Sans Condensed 800`.

Checklist específico:

- `assetx/CHECKLIST_IDENTIDADE_ICONES_FONTES_NPG.md`

---

## Estrutura geral

Modelo recomendado: site institucional modular multipáginas, com uma home objetiva e páginas isoladas para aprofundar cada área principal.

Estrutura atual:

1. Home `/`.
2. Soluções `/solucoes`.
3. Portfólio `/portfolio`.
4. Clientes `/clientes`.
5. Artigos `/artigos`.
6. Sobre `/sobre`.
7. Contato `/contato`.

Papel da home:

- causar boa primeira impressão;
- apresentar posicionamento, autoridade e principais caminhos;
- não concentrar todo o site em uma única landing longa.

Papel das páginas internas:

- aprofundar cada assunto com clareza;
- deixar o site mais premium, organizado e escalável;
- facilitar apresentação comercial e navegação mobile.

Camada adicional:

- vídeo institucional de fundo/apoio visual em momentos estratégicos, sem competir com o conteúdo.

---

## Header

Objetivo: orientar navegação e deixar contato imediato sempre disponível.

Conteúdo:

- marca NPG;
- menu principal;
- botão de WhatsApp.

Menu:

- Soluções -> `#solucoes`
- Portfólio -> `#portfolio`
- Clientes -> `#clientes`
- Artigos -> `#artigos`
- Sobre -> `#sobre`

Botão principal:

- Texto: `Entre em contato conosco`
- Destino: `https://wa.me/5599984011330`

Marca:

- Desktop: preferir versão completa `NPG + ENGENHARIA E CONSTRUÇÕES` em cinza, se houver espaço.
- Mobile: usar versão reduzida `NPG` para preservar altura e leitura.

Responsivo:

- Desktop: menu horizontal e CTA visível.
- Tablet: menu compacto ou reduzido, CTA ainda visível se couber.
- Mobile: logo reduzido, botão/ícone de menu e CTA para WhatsApp priorizado.

---

## Home

Objetivo: dizer rapidamente o que a NPG faz, para quem faz e onde atua, encaminhando o visitante para páginas específicas.

Headline:

`Engenharia para empresas, obras e reformas no Maranhão, Pará e Piauí`

Subtítulo:

`Com sede em São Luís, a NPG Engenharia atua em projetos, execuções, reformas e regularizações com precisão técnica, qualidade e confiança.`

Texto de apoio:

`Da avaliação inicial à entrega da obra, unimos experiência de mercado, acompanhamento técnico e parceria para reduzir riscos e garantir mais segurança em cada etapa.`

Botões:

- `Solicitar avaliação técnica` -> WhatsApp.
- `Ver soluções para empresas` -> `#solucoes`.

Imagem/vídeo:

- imagem fallback: `assetx/site-imagens-mapeadas/01-hero-abertura-engenheiro-obra-16x9.png`;
- vídeo web: `assetx/videos/video-fundo-institucional-npg-web.mp4`;
- pôster/fallback: `assetx/videos/video-fundo-institucional-npg-poster.jpg`;
- matriz original preservada: `assetx/videos/video-fundo-institucional-npg-1m43s.mp4`;
- aplicar overlay grafite para leitura;
- não deixar vídeo competir com texto.

Responsivo:

- Desktop: composição com texto forte e imagem/vídeo como fundo ou lateral dominante.
- Mobile: texto primeiro, CTA visível antes da dobra se possível; vídeo pode ser substituído por imagem estática.

---

## Página Soluções

Objetivo: explicar os serviços da NPG para empresas que precisam construir, reformar, regularizar ou executar com segurança.

Seções:

- Hero da página.
- Grid completo de serviços.
- Diferenciais técnicos.
- CTA para avaliação.

---

## Página Portfólio

Objetivo: mostrar obras, projetos e reformas realizadas como prova concreta de experiência.

Seções:

- Hero do portfólio.
- Grid de cases.
- CTA para nova obra.

---

## Página Clientes

Objetivo: fazer empresas se reconhecerem nos segmentos atendidos pela NPG.

Seções:

- Hero de clientes.
- Segmentos atendidos.
- Imagem de apoio corporativo.
- CTA para demanda empresarial.

---

## Página Artigos

Objetivo: mostrar autoridade técnica com conteúdos sobre reformas, regularização, acompanhamento de obra e projeto estrutural.

Interação:

- No desktop, ao passar o mouse sobre cada artigo, aparecem tópicos do conteúdo.
- No mobile, os tópicos ficam visíveis sem depender de hover.

---

## Página Sobre

Objetivo: apresentar a NPG, sua atuação regional e o Engenheiro Natanael Gomes.

Seções:

- Hero institucional.
- Texto sobre a NPG.
- Foto institucional.
- Barra de autoridade.

---

## Página Contato

Objetivo: converter interesse em conversa direta por WhatsApp ou formulário.

Seções:

- Hero de contato.
- WhatsApp e canais.
- Formulário de solicitação.
- Perguntas frequentes.

---

## Barra de autoridade e atuação regional

Objetivo: reforçar confiança logo após a primeira chamada.

Conteúdo sugerido:

- `15 anos de experiência no mercado`
- `Obras de pequeno, médio e grande porte`
- `Sede em São Luís`
- `Atendimento no Maranhão, Pará e Piauí`

Observação:

- Se o cliente preferir evitar número muito específico em algum momento, trocar por `Desde 2010`.

Responsivo:

- Desktop: linha horizontal com quatro blocos.
- Mobile: grid 2x2 ou lista compacta.

---

## 4. Soluções

Objetivo: mostrar claramente o que a NPG resolve para empresas e clientes.

Título:

`Soluções de engenharia para empresas e obras de responsabilidade`

Subtítulo:

`Atendimento técnico para negócios que precisam construir, reformar, regularizar ou executar com segurança.`

Texto:

`A NPG atende demandas de pequeno, médio e grande porte, com foco em empresas, indústrias, lojas e clientes que precisam de uma engenharia presente, organizada e confiável.`

Cards:

- Execução de obras.
- Reformas comerciais, industriais e institucionais.
- Projetos estruturais e complementares.
- Regularização de imóveis.
- Construções financiadas.

Botão:

- `Falar com a engenharia` -> WhatsApp.

Responsivo:

- Desktop: grid de 3 ou 5 cards, dependendo do layout.
- Tablet: grid 2 colunas.
- Mobile: uma coluna, cards curtos, imagem 4:3 e CTA após a lista.

---

## 5. Diferenciais

Objetivo: explicar por que uma empresa deveria escolher a NPG.

Título:

`Por que empresas escolhem a NPG`

Subtítulo:

`Experiência, precisão técnica e parceria para transformar obras em decisões mais seguras.`

Texto:

`A NPG Engenharia reúne know-how, obras executadas em diferentes portes e atuação regional para atender empresas que não podem correr riscos com improviso, atraso ou baixa qualidade.`

Pontos:

- Experiência no mercado de engenharia e construção.
- Obras de pequeno, médio e grande porte executadas.
- Atendimento a empresas, indústrias, lojas e clientes corporativos.
- Sede em São Luís e atuação no Maranhão, Pará e Piauí.
- Acompanhamento técnico com alta precisão.
- Confiança, parceria e compromisso com a qualidade.

Imagem:

- `assetx/site-imagens-mapeadas/02-diferenciais-autoridade-engenheiro-4x5.png`

Botão:

- `Conhecer obras realizadas` -> `#portfolio`

Responsivo:

- Desktop: texto/lista de um lado e imagem vertical do outro.
- Mobile: lista primeiro, imagem depois ou imagem reduzida entre título e lista.

---

## 6. Portfólio

Objetivo: transformar obras em prova concreta de capacidade técnica.

Título:

`Obras, projetos e execuções realizadas`

Subtítulo:

`Experiência aplicada em projetos arquitetônicos, reformas, obras comerciais, estruturas metálicas, fachadas e regularizações.`

Texto:

`Cada obra da NPG representa uma combinação entre planejamento técnico, execução responsável e confiança. O portfólio deve mostrar não apenas imagens, mas o contexto de cada entrega: o que foi feito, qual desafio foi enfrentado e como a engenharia contribuiu para uma obra mais segura, funcional e valorizada.`

Cases iniciais:

- Projeto arquitetônico para ponto comercial moderno.
- Obra com estrutura metálica em Santa Inês.
- Obra de almoxarifado em fase final.
- Projeto de fachada para templo em Barreirinhas.
- Reforma de unidade institucional em Santa Rita.

Estrutura de cada card:

- imagem;
- categoria;
- localidade quando houver;
- título;
- resumo curto;
- link/ação `Ver detalhes` se houver página interna futura.

Botão:

- `Solicitar avaliação para minha obra` -> WhatsApp.

Responsivo:

- Desktop: grid de cases com cards 4:3.
- Tablet: 2 colunas.
- Mobile: uma coluna, sem carrossel obrigatório.

---

## 7. Clientes e segmentos atendidos

Objetivo: fazer empresas se reconhecerem no site.

Título:

`Clientes e segmentos atendidos`

Subtítulo:

`Atuação junto a empresas, indústrias, lojas e clientes corporativos em diferentes regiões.`

Texto:

`A NPG atende negócios que precisam de obras, reformas, projetos e regularizações com responsabilidade técnica. A experiência em diferentes portes de obra permite atender desde demandas pontuais até projetos mais complexos.`

Segmentos:

- Empresas e lojas.
- Indústrias.
- Comércios.
- Clientes corporativos.
- Obras comerciais.
- Unidades institucionais.

Depoimentos:

- usar apenas depoimentos reais ou textos claramente internos até validação;
- coletar nome, cargo/segmento e autorização de uso;
- não depender de logos de clientes se não houver autorização.

Imagem:

- `assetx/site-imagens-mapeadas/07-clientes-segmento-industrial-galpao-16x9.png`

Responsivo:

- Desktop: segmentos em grid e depoimentos em cards.
- Mobile: segmentos em lista/cards curtos e depoimentos empilhados.

---

## 8. Sobre a NPG

Objetivo: humanizar a empresa e apresentar a base institucional.

Título:

`Sobre a NPG Engenharia`

Subtítulo:

`Uma empresa de engenharia construída sobre experiência, confiança e responsabilidade técnica.`

Texto:

`Nascida da experiência prática em engenharia e construção, a NPG foi criada com o propósito de entregar obras com acompanhamento próximo, qualidade e compromisso com a confiança do cliente. Ao longo de sua trajetória, consolidou atuação em projetos, reformas, regularizações e execuções de pequeno, médio e grande porte, atendendo empresas e clientes em São Luís, no Maranhão, Pará e Piauí.`

Imagem:

- `assetx/site-imagens-mapeadas/03-sobre-engenheiro-natanael-4x5.png`

Botão:

- `Falar com nossa equipe` -> WhatsApp.

Responsivo:

- Desktop: texto e imagem lado a lado.
- Mobile: texto em blocos curtos, imagem com corte vertical e CTA ao final.

---

## 9. Artigos e conteúdos técnicos

Objetivo: mostrar autoridade e educar empresas antes da tomada de decisão.

Título:

`Conteúdos técnicos para obras mais seguras`

Subtítulo:

`Informação para empresas que querem tomar melhores decisões antes de construir, reformar ou regularizar.`

Texto:

`Os artigos devem reforçar autoridade e ajudar o cliente a entender riscos, etapas e cuidados técnicos antes de iniciar uma obra.`

Artigos iniciais:

- Como evitar problemas em reformas comerciais.
- Por que sua empresa precisa de acompanhamento técnico em obras.
- Regularização de imóveis comerciais: quando sua empresa precisa?
- Projeto estrutural: por que ele reduz riscos na obra.

Botão:

- `Ver artigos` -> seção ou página de artigos futura.

Responsivo:

- Desktop: grid de 4 artigos ou 3 + destaque.
- Tablet: 2 colunas.
- Mobile: lista vertical com thumbnails 16:9.

---

## 10. Perguntas frequentes

Objetivo: reduzir dúvidas antes do contato e aumentar conversão.

Perguntas recomendadas:

- A NPG atende apenas São Luís?
- A empresa atende Maranhão, Pará e Piauí?
- A NPG faz projetos e também executa obras?
- A NPG atende empresas e pessoas físicas?
- Como funciona a primeira avaliação técnica?
- A NPG trabalha com regularização de imóveis?
- É possível solicitar atendimento pelo WhatsApp?

Responsivo:

- Desktop: acordeão em duas colunas ou uma coluna ampla.
- Mobile: acordeão em coluna única, com áreas de toque confortáveis.

---

## 11. Contato

Objetivo: transformar interesse em conversa direta.

Título:

`Solicite uma avaliação técnica`

Subtítulo:

`Fale com a NPG Engenharia sobre sua obra, reforma, projeto ou regularização.`

Texto:

`Atendemos empresas e clientes no Maranhão, Pará e Piauí a partir da nossa sede em São Luís. Envie sua demanda e nossa equipe irá entender o cenário para indicar o melhor caminho técnico.`

Campos:

- Nome.
- Empresa.
- Telefone ou WhatsApp.
- Cidade e estado.
- Tipo de demanda.
- Mensagem.

Botões:

- `Enviar mensagem pelo WhatsApp` -> `https://wa.me/5599984011330`
- `Enviar solicitação` -> formulário.

Imagem:

- `assetx/site-imagens-mapeadas/12-contato-atendimento-tecnico-4x5.png`

Responsivo:

- Desktop: formulário de um lado, imagem do outro.
- Mobile: WhatsApp antes do formulário ou em destaque logo no início da seção.

---

## 12. Rodapé

Objetivo: fechar com presença institucional e caminhos de contato.

Conteúdo:

- marca NPG;
- descrição curta;
- WhatsApp;
- email planejado;
- Instagram;
- sede em São Luís/MA;
- atendimento no Maranhão, Pará e Piauí;
- links principais.

Marca:

- usar versão completa se houver espaço;
- usar versão reduzida em mobile se o descritor ficar ilegível.

CTA:

- `Solicitar avaliação técnica` -> WhatsApp.

Responsivo:

- Desktop: colunas organizadas.
- Mobile: blocos empilhados, contato fácil e sem excesso de links.

---

## Vídeo institucional

Arquivo:

- `assetx/videos/video-fundo-institucional-npg-web.mp4`
- `assetx/videos/video-fundo-institucional-npg-poster.jpg`
- matriz original: `assetx/videos/video-fundo-institucional-npg-1m43s.mp4`

Uso recomendado:

- hero;
- faixa institucional;
- fundo sutil em área de autoridade;
- não usar atrás de textos longos;
- aplicar overlay grafite ou dessaturação;
- sem áudio;
- no mobile, considerar imagem estática ou autoplay muito controlado.

---

## Expansão modular

Páginas internas previstas para crescimento:

- `/servicos/execucao-de-obras`
- `/servicos/reformas-comerciais`
- `/servicos/projetos-estruturais`
- `/servicos/regularizacao-de-imoveis`
- `/portfolio`
- `/portfolio/nome-do-case`
- `/artigos`
- `/artigos/nome-do-artigo`

As páginas principais já seguem estrutura modular, com rotas separadas para início, soluções, portfólio, clientes, artigos, sobre e contato.

---

## Checklist antes de construir

- Validar versão completa da marca com descritor cinza.
- Confirmar se o header desktop usará marca completa ou reduzida.
- Validar imagens com o Engenheiro Natanael Gomes.
- Coletar depoimentos reais ou manter seção preparada sem publicar falas não validadas.
- Confirmar configuração do email `contato@npgengenharia.com`.
- Definir se o vídeo será usado no hero, em faixa institucional ou nos dois.
- Construir e revisar todas as seções em desktop, tablet e mobile.
