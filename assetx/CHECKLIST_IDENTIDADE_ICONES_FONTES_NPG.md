# Checklist de identidade, ícones, fontes e pré-build - NPG Engenharia

Este checklist registra decisões e pendências antes de construir o site.

---

## 1. Ícones SVG

### Decisão recomendada

Usar `Tabler Icons` como família principal de ícones SVG do site.

Motivo:

- possui ícones de interface, sistema, construção, comunicação, localização e marcas;
- tem categoria `Brand`, então cobre WhatsApp e Instagram dentro da mesma linguagem visual;
- trabalha com grid 24x24 e traço 2px;
- permite uso como SVG inline, imagem, sprite ou React;
- licença MIT, liberada para uso pessoal e comercial.

Fonte pesquisada:

- https://tabler.io/icons

Arquivos sociais copiados para o projeto:

- `assetx/icons/tabler/brand-whatsapp.svg`
- `assetx/icons/tabler/brand-instagram.svg`

Os dois usam `stroke="currentColor"`, então a cor deve ser controlada pelo contexto visual do componente.

### Regra de uso

- Usar ícones em linha, sem preenchimento pesado, para combinar com a direção técnica da NPG.
- Tamanho base: 24px.
- Tamanho pequeno em links/menus: 18px ou 20px.
- Tamanho em cards/destaques: 28px ou 32px.
- Stroke padrão: 2px.
- Cor padrão: grafite ou azul-aço.
- Vermelho NPG apenas para ações principais, estados de foco e detalhes de conversão.
- Não misturar estilos outline, filled e duotone na mesma interface.
- Não usar ícones coloridos demais; WhatsApp e Instagram podem ser monocromáticos para manter consistência.
- Regra de cor obrigatória: ícones SVG devem ficar vermelhos em fundo branco/claro e brancos em fundo vermelho. Em fundo grafite, usar branco.

### Ícones prováveis por uso

Header e navegação:

- menu;
- fechar;
- seta;
- WhatsApp.

Contato:

- WhatsApp;
- telefone;
- e-mail;
- Instagram;
- mapa/localização.

Soluções:

- obra/construção;
- prédio/empresa;
- fábrica/indústria;
- régua/medição;
- documento/projeto;
- escudo/check;
- ferramenta.

Portfólio:

- mapa/localização;
- categoria;
- calendário, se houver data;
- seta para detalhes.

Artigos:

- artigo/documento;
- leitura;
- seta.

FAQ:

- chevron para abrir/fechar.

Rodapé:

- WhatsApp;
- Instagram;
- e-mail;
- localização.

### Alternativas pesquisadas

`Lucide`

- Muito boa para ícones de interface.
- SVG leve, consistente, customizável e com licença ISC.
- Porém não é a melhor escolha como família única se precisarmos de WhatsApp/Instagram com segurança, porque o foco dela não é marcas sociais.
- Fonte: https://lucide.dev/

`Simple Icons`

- Excelente para marcas oficiais, com mais de 3400 ícones SVG de marcas populares.
- Melhor opção se a prioridade for fidelidade aos símbolos de WhatsApp e Instagram.
- Não é uma família completa de interface; eu usaria apenas como apoio para marcas se necessário.
- Fonte: https://github.com/simple-icons/simple-icons

`Phosphor Icons`

- Família ampla, com SVGs por peso e licença MIT.
- Visual mais arredondado e amigável.
- Boa alternativa, mas menos alinhada com a direção angular/técnica da NPG do que Tabler.
- Fonte: https://github.com/phosphor-icons/core

### Regra final sugerida

Usar `Tabler Icons` para tudo na primeira versão.

Se o cliente exigir símbolos sociais mais fiéis às marcas oficiais, usar `Simple Icons` apenas para WhatsApp e Instagram, mantendo tamanho, cor e alinhamento visual padronizados.

---

## 2. Fonte

### O que o projeto já tem

As fontes estão disponíveis dentro do projeto em:

- `assetx/design-system/fonts/`

Arquivos encontrados:

- `ibm-plex-sans-400.woff2`
- `ibm-plex-sans-500.woff2`
- `ibm-plex-sans-600.woff2`
- `ibm-plex-sans-700.woff2`
- `ibm-plex-sans-condensed-700.woff2`
- `fonts.css`
- `manifest.json`

Fonte definida pelo design system:

- Display: `IBM Plex Sans Condensed`, pesos 700/800.
- Corpo/UI: `IBM Plex Sans`, pesos 400/500/600/700.

### Ponto de atenção

Os arquivos locais existem, mas parecem ser subsets pequenos. O `fonts.css` atual declara um `unicode-range` muito específico, então antes da construção final é preciso validar se os arquivos cobrem bem português, incluindo acentos comuns.

Outro ponto: o design system cita `IBM Plex Sans Condensed` em 700/800, mas localmente só encontrei o peso 700.

### Decisão recomendada

- Usar IBM Plex como fonte do site.
- Antes de construir, substituir ou complementar os arquivos locais por subsets Latin/Latin Extended completos.
- Garantir peso 800 da `IBM Plex Sans Condensed` se o layout usar títulos muito fortes.
- Manter `font-display: swap`.
- Definir fallback claro para evitar quebra visual.

Fallback recomendado:

```css
font-family: "IBM Plex Sans", Inter, Roboto, system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
```

---

## 3. O que ainda pode estar faltando

### Marca

- Criar ou validar versão vetorial completa `NPG + ENGENHARIA E CONSTRUÇÕES` com descritor cinza.
- Gerar favicon com `NPG` reduzido.
- Gerar pacote de ícones do site: favicon, Apple touch icon, mask icon e favicons em tamanhos principais.
- Criar imagem Open Graph para compartilhamento em WhatsApp/Instagram.

### Ícones

- Confirmar `Tabler Icons` como família final.
- Listar os ícones exatos antes da build.
- Baixar ou importar apenas os ícones usados.
- Padronizar tamanho, stroke e cor.
- Garantir que ícones informativos tenham texto acessível ou `aria-label`.

### Fontes

- Validar subset Latin/Português.
- Adicionar `IBM Plex Sans Condensed 800` se necessário.
- Testar acentos: `São Luís`, `Maranhão`, `Pará`, `Piauí`, `Construções`, `Regularização`.
- Evitar depender de Google Fonts em produção se a decisão for carregar tudo localmente.

### Conteúdo

- Confirmar CNPJ, CREA ou dados de responsabilidade técnica que possam aparecer no rodapé ou sobre.
- Confirmar se pode usar `Desde 2010` e/ou `15 anos de experiência`.
- Coletar depoimentos reais antes de publicar.
- Coletar autorização para logos de clientes, se forem usados.
- Completar detalhes dos cases do portfólio: local, tipo de obra, desafio, solução e resultado.
- Validar a história institucional fictícia antes da publicação.

### Conversão

- Criar mensagem pronta para WhatsApp com contexto da obra.
- Definir se o formulário envia para e-mail, CRM, WhatsApp ou planilha.
- Configurar `contato@npgengenharia.com`.
- Decidir se haverá botão fixo de WhatsApp no mobile.
- Definir eventos de conversão: clique no WhatsApp, envio de formulário, clique em Instagram.

### SEO e presença local

- Definir title e meta description da home.
- Criar sitemap e robots.
- Configurar Open Graph e Twitter card.
- Pensar em dados estruturados para empresa local/serviços.
- Validar Google Business Profile da NPG.
- Trabalhar palavras-chave regionais: engenharia em São Luís, obras no Maranhão, reformas comerciais, regularização de imóveis, projetos estruturais.

### Performance

- Comprimir imagens para WebP/AVIF.
- Criar versões responsivas das imagens.
- Gerar poster/fallback do vídeo.
- Comprimir o vídeo de 66 MB para uma versão web, mantendo o arquivo original como master.
- Criar WebM opcional.
- Usar lazy loading nas imagens fora da primeira dobra.

### Acessibilidade

- Garantir contraste do vermelho com branco e grafite.
- Criar foco visível em links, botões e campos.
- Usar textos alternativos nas imagens.
- Respeitar `prefers-reduced-motion` para vídeo e animações.
- Não depender apenas de cor para indicar estados.

### Mobile

- Definir comportamento do menu mobile.
- Priorizar CTA de WhatsApp.
- Garantir botões com toque confortável.
- Evitar vídeo pesado no primeiro carregamento mobile.
- Garantir que cards, formulários e FAQs fiquem em coluna única.
- Testar leitura sem zoom.

### Técnica

- Definir stack do site.
- Definir domínio e hospedagem.
- Configurar SSL.
- Definir analytics, se necessário.
- Definir política de privacidade caso haja formulário/analytics.
- Fazer backup dos assets originais.

---

## Recomendação final

Para a NPG, eu seguiria com:

- `Tabler Icons` como família única de SVG.
- `IBM Plex Sans` e `IBM Plex Sans Condensed` como fontes oficiais.
- Marca reduzida `NPG` para favicon/indicadores.
- Marca completa com descritor cinza para contextos institucionais.
- Vídeo e imagens otimizados antes da publicação.
- Mobile como prioridade real de conversão.
