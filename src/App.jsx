import { useEffect, useRef, useState } from "react";
import {
  IconArrowRight,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconBriefcase,
  IconBuildingFactory2,
  IconBuildingStore,
  IconBuildingWarehouse,
  IconCertificate,
  IconChecklist,
  IconChevronDown,
  IconCrane,
  IconFileText,
  IconHomeCog,
  IconMail,
  IconMap2,
  IconMapPin,
  IconMenu2,
  IconPhoneCall,
  IconRulerMeasure,
  IconShieldCheck,
  IconTools,
  IconX,
} from "@tabler/icons-react";

const whatsappUrl =
  "https://wa.me/5599984011330?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20NPG%20Engenharia%20e%20gostaria%20de%20solicitar%20uma%20avalia%C3%A7%C3%A3o%20t%C3%A9cnica.";

const backgroundVideoSrc = "/assets/videos/video-fundo-institucional-npg-web.mp4";
const backgroundVideoPoster = "/assets/videos/video-fundo-institucional-npg-poster.jpg";

const navItems = [
  ["Início", "/"],
  ["Soluções", "/solucoes"],
  ["Portfólio", "/portfolio"],
  ["Clientes", "/clientes"],
  ["Artigos", "/artigos"],
  ["Sobre", "/sobre"],
];

const authorityItems = [
  ["Desde 2010", "Experiência em engenharia e construção"],
  ["3 estados", "Maranhão, Pará e Piauí"],
  ["São Luís", "Sede técnica e atendimento regional"],
  ["Obras de porte", "Pequeno, médio e grande porte"],
];

const solutions = [
  {
    slug: "execucao-de-obras",
    title: "Execução de obras",
    text: "Para empresas que precisam tirar uma obra do papel com planejamento, acompanhamento técnico e controle de qualidade.",
    sales: "Tire a obra do papel com direção técnica, cronograma mais claro e menos risco de retrabalho.",
    proof: "Planejamento, acompanhamento e controle da execução.",
    image: "/assets/images/imagem2.png",
    icon: IconCrane,
  },
  {
    slug: "reformas",
    title: "Reformas comerciais e institucionais",
    text: "Para negócios que precisam adequar, ampliar ou melhorar um espaço sem perder de vista prazo, segurança e operação.",
    sales: "Adequações comerciais conduzidas com método para preservar prazo, segurança e funcionamento do espaço.",
    proof: "Ideal para lojas, unidades institucionais e ambientes empresariais.",
    image: "/assets/images/imagem5.png",
    icon: IconTools,
  },
  {
    slug: "projetos-estruturais",
    title: "Projetos estruturais e complementares",
    text: "Para quem precisa de documentação técnica clara antes de executar, reduzir riscos e evitar decisões improvisadas.",
    sales: "Documentação técnica para executar certo, orçar melhor e evitar improvisos durante a obra.",
    proof: "Estrutural, hidráulica, elétrica e compatibilizações.",
    image:
      "/assets/images/04-solucoes-projetos-estruturais-complementares-4x3.png",
    icon: IconRulerMeasure,
  },
  {
    slug: "regularizacao-de-imoveis",
    title: "Regularização de imóveis",
    text: "Para empresas e proprietários que precisam organizar documentação, plantas e condições técnicas do imóvel.",
    sales: "Organize plantas, documentos e condições técnicas para usar, vender, financiar ou reformar com mais segurança.",
    proof: "Apoio para tirar o imóvel da informalidade.",
    image: "/assets/images/05-solucoes-regularizacao-imoveis-4x3.png",
    icon: IconFileText,
  },
  {
    slug: "construcoes-financiadas",
    title: "Construções financiadas",
    text: "Para clientes que precisam alinhar terreno, projeto, documentação e execução dentro de uma construção financiada.",
    sales: "Transforme crédito, terreno e projeto em uma obra viável com orientação técnica desde o início.",
    proof: "Clareza antes da aprovação, do orçamento e da execução.",
    image: "/assets/images/06-solucoes-construcoes-financiadas-4x3.png",
    icon: IconHomeCog,
  },
];

const differentiators = [
  "Know-how técnico aplicado em obras de diferentes portes.",
  "Acompanhamento próximo para reduzir riscos de improviso.",
  "Atuação com empresas, indústrias, lojas e unidades institucionais.",
  "Base em São Luís com atendimento no Maranhão, Pará e Piauí.",
  "Precisão técnica, organização e parceria durante cada etapa.",
];

const portfolio = [
  {
    title: "Projeto comercial documentado e valorizado",
    category: "Projeto arquitetônico, estrutural e complementares",
    location: "Maranhão",
    image: "/assets/images/imagem1.jpg",
    role: "Projetos complementares e estrutural elaborados pela NPG",
    detail: "Mais de 50m2 de área construída, com proposta moderna, segura e pronta para orientar uma execução documentada.",
    result: "Mais clareza técnica para o cliente investir em uma obra valorizada e sem decisões improvisadas.",
    points: ["Projeto arquitetônico", "Estrutural", "Complementares"],
  },
  {
    title: "Estrutura metálica com vão livre de 11 metros",
    category: "Projeto e execução de obra",
    location: "Santa Inês/MA",
    image: "/assets/images/imagem2.png",
    role: "Projeto de autoria da NPG com execução em andamento",
    detail: "Uso de elementos metálicos para vencer grandes vãos, acelerar a execução e tornar a solução mais eficiente.",
    result: "Aplicação técnica para resolver desempenho estrutural, prazo e funcionalidade da obra.",
    points: ["Vão livre de 11m", "Estrutura metálica", "Execução"],
  },
  {
    title: "Almoxarifado em fase final de execução",
    category: "Execução de obra",
    location: "Maranhão",
    image: "/assets/images/imagem3.png",
    role: "Execução com acompanhamento técnico e ajustes finais de cobertura e elétrica",
    detail: "Obra em etapa avançada, com instalação de telas nos vãos entre pilares para atender à funcionalidade desejada.",
    result: "Entrega conduzida com dedicação, responsabilidade, segurança e atenção às normas técnicas de desempenho.",
    points: ["Cobertura", "Pontos elétricos", "Normas técnicas"],
  },
  {
    title: "Fachada para templo institucional",
    category: "Projeto de fachada",
    location: "Barreirinhas/MA",
    image: "/assets/images/imagem4.png",
    role: "Projeto de fachada para novo templo da Igreja Presbiteriana",
    detail: "Desenvolvimento de fachada institucional com leitura arquitetônica mais clara para valorizar o espaço e sua presença urbana.",
    result: "Projeto com responsabilidade estética, técnica e simbólica para uma obra de uso coletivo.",
    points: ["Fachada", "Institucional", "Barreirinhas"],
  },
  {
    title: "Reforma concluída de unidade institucional",
    category: "Reforma e adequação",
    location: "Santa Rita/MA",
    image: "/assets/images/imagem5.png",
    role: "Reforma concluída em unidade de atendimento institucional",
    detail: "Adequação de espaço existente para melhorar uso, acabamento e funcionamento da unidade.",
    result: "Ambiente entregue com foco em operação, qualidade e confiança para quem utiliza o espaço.",
    points: ["Reforma", "Adequação", "Santa Rita"],
  },
];

const segments = [
  ["Empresas e lojas", IconBuildingStore],
  ["Indústrias", IconBuildingFactory2],
  ["Comércios", IconBriefcase],
  ["Unidades institucionais", IconCertificate],
  ["Obras comerciais", IconBuildingWarehouse],
  ["Clientes corporativos", IconShieldCheck],
];

const articles = [
  {
    slug: "execucao-de-obras",
    title: "Execução de obras: como reduzir riscos antes de começar",
    tag: "Execução de obras",
    image: "/assets/images/imagem2.png",
    excerpt:
      "Toda execução de obra exige planejamento, acompanhamento e decisões técnicas bem orientadas para reduzir retrabalho, atraso e risco.",
    topics: ["Planejamento de etapas", "Acompanhamento técnico", "Controle de qualidade"],
    sections: [
      {
        title: "A execução começa antes do canteiro",
        text: "Uma obra segura depende de leitura técnica do local, definição de etapas, compatibilização de projetos e entendimento claro do objetivo do cliente. Antes da movimentação de equipe e materiais, é preciso saber o que será feito, em qual sequência e com quais critérios de qualidade.",
      },
      {
        title: "Acompanhamento técnico reduz improvisos",
        text: "O acompanhamento profissional ajuda a identificar riscos, corrigir desvios e orientar decisões durante a obra. Em ambientes comerciais, industriais ou institucionais, essa presença técnica evita que soluções improvisadas comprometam prazo, segurança e acabamento.",
      },
      {
        title: "A NPG atua com controle e proximidade",
        text: "A NPG Engenharia conduz execuções de pequeno, médio e grande porte com atenção ao planejamento, à comunicação e à qualidade técnica. O objetivo é entregar clareza para o cliente e consistência em cada etapa da construção.",
      },
    ],
  },
  {
    slug: "reformas",
    title: "Reformas comerciais e institucionais sem parar a operação",
    tag: "Reformas",
    image: "/assets/images/imagem5.png",
    excerpt:
      "Reformar um espaço em uso pede método, previsibilidade e cuidado para que a obra não prejudique a rotina da empresa.",
    topics: ["Levantamento técnico inicial", "Compatibilização com operação", "Prazo e segurança"],
    sections: [
      {
        title: "Reforma comercial precisa respeitar a operação",
        text: "Empresas, lojas e instituições geralmente não podem simplesmente parar. Por isso, uma reforma bem conduzida considera circulação, acesso, segurança, horários, interferências e etapas que reduzem impacto na rotina.",
      },
      {
        title: "O levantamento inicial define o caminho",
        text: "Antes de executar, é necessário entender estrutura, instalações, acabamentos, necessidades do negócio e limitações do imóvel. Esse diagnóstico evita decisões apressadas e permite organizar uma reforma com mais controle.",
      },
      {
        title: "Qualidade técnica também é gestão",
        text: "A NPG Engenharia atua em reformas comerciais e institucionais com foco em prazo, segurança, comunicação e qualidade. A reforma deixa de ser apenas uma intervenção física e passa a ser uma solução técnica para o funcionamento do espaço.",
      },
    ],
  },
  {
    slug: "projetos-estruturais",
    title: "Projetos estruturais e complementares evitam improvisos na obra",
    tag: "Projetos",
    image: "/assets/images/04-solucoes-projetos-estruturais-complementares-4x3.png",
    excerpt:
      "Projetos técnicos bem resolvidos orientam a execução, reduzem dúvidas no canteiro e dão segurança para o cliente decidir.",
    topics: ["Compatibilização técnica", "Documentação clara", "Execução mais segura"],
    sections: [
      {
        title: "Projeto é a base da execução correta",
        text: "Quando uma obra começa sem documentação técnica suficiente, cada dúvida vira risco de improviso. Projetos estruturais e complementares ajudam a orientar equipe, compras, etapas e decisões com mais precisão.",
      },
      {
        title: "Compatibilizar evita conflito na obra",
        text: "Estrutura, hidráulica, elétrica e acabamentos precisam conversar entre si. A compatibilização diminui retrabalho, interferências e correções durante a execução, principalmente em obras comerciais e institucionais.",
      },
      {
        title: "Clareza técnica gera segurança para o cliente",
        text: "A NPG Engenharia desenvolve projetos para dar direção à obra e tornar a execução mais previsível. Com documentação clara, o cliente entende melhor o que será feito e a equipe executa com menos incerteza.",
      },
    ],
  },
  {
    slug: "regularizacao-de-imoveis",
    title: "Regularização de imóveis: quando sua empresa precisa agir",
    tag: "Regularização",
    image: "/assets/images/05-solucoes-regularizacao-imoveis-4x3.png",
    excerpt:
      "A regularização técnica ajuda empresas a organizar documentação, reduzir riscos e dar mais segurança ao uso ou negociação do imóvel.",
    topics: ["Documentos e plantas", "Adequação do imóvel", "Segurança para negociar"],
    sections: [
      {
        title: "Regularizar é proteger o uso do imóvel",
        text: "Imóveis com documentação incompleta podem gerar insegurança para operar, reformar, vender, financiar ou ampliar. A regularização identifica pendências e organiza o caminho técnico para deixar o imóvel em condição mais segura.",
      },
      {
        title: "Cada caso exige leitura técnica",
        text: "Nem toda regularização segue o mesmo caminho. É preciso entender planta, área construída, histórico, finalidade de uso e exigências aplicáveis ao imóvel. Essa leitura evita perda de tempo e direciona melhor as próximas etapas.",
      },
      {
        title: "A NPG orienta com clareza",
        text: "A NPG Engenharia apoia clientes que precisam sair da informalidade, organizar documentação e entender as adequações necessárias. O foco é transformar uma situação confusa em um plano técnico objetivo.",
      },
    ],
  },
  {
    slug: "construcoes-financiadas",
    title: "Construções financiadas: o que alinhar antes da obra",
    tag: "Construções financiadas",
    image: "/assets/images/06-solucoes-construcoes-financiadas-4x3.png",
    excerpt:
      "Construir com financiamento exige alinhamento entre terreno, projeto, orçamento, documentação e execução técnica.",
    topics: ["Terreno e projeto", "Etapas de aprovação", "Execução com previsibilidade"],
    sections: [
      {
        title: "O financiamento exige organização técnica",
        text: "Antes da obra, é necessário alinhar terreno, projeto, documentação e estimativas de execução. Quanto mais claro estiver o escopo, mais previsível fica a jornada entre aprovação, liberação e construção.",
      },
      {
        title: "Projeto e orçamento precisam andar juntos",
        text: "A construção financiada depende de decisões técnicas que impactam custo, prazo e aprovação. Um bom planejamento evita escolhas incompatíveis com o orçamento e ajuda o cliente a avançar com mais segurança.",
      },
      {
        title: "A NPG acompanha o cliente no processo",
        text: "A NPG Engenharia orienta o cliente desde a análise inicial até as decisões técnicas da construção, buscando clareza para transformar o financiamento em uma obra viável, bem planejada e executada com responsabilidade.",
      },
    ],
  },
];

const faqItems = [
  [
    "A NPG atende apenas São Luís?",
    "A sede fica em São Luís, mas o atendimento se estende ao Maranhão, Pará e Piauí.",
  ],
  [
    "A empresa faz projeto e execução?",
    "Sim. A atuação envolve projetos, execuções, reformas, regularizações e acompanhamento técnico conforme a demanda.",
  ],
  [
    "Atende empresas e pessoas físicas?",
    "Sim. O foco principal é o atendimento a empresas, mas também há demandas de construção, reforma, regularização e construção financiada para pessoas físicas.",
  ],
  [
    "Como começa a primeira avaliação?",
    "O cliente envia a demanda, cidade, tipo de obra e contexto. A NPG entende o cenário e indica o melhor caminho técnico.",
  ],
];

function usePath() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return [path, setPath];
}

function navigateTo(href, setPath) {
  if (!href.startsWith("/")) return false;
  const target = new URL(href, window.location.origin);
  window.history.pushState({}, "", href);
  setPath(target.pathname);
  window.setTimeout(() => {
    if (target.hash) {
      document.querySelector(target.hash)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 0);
  return true;
}

function SmartLink({ href, setPath, className = "", children, ...props }) {
  return (
    <a
      className={className}
      href={href}
      onClick={(event) => {
        if (href.startsWith("/")) {
          event.preventDefault();
          navigateTo(href, setPath);
        }
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function IconWrap({ children, tone = "red" }) {
  return <span className={`icon-wrap icon-${tone}`}>{children}</span>;
}

function Reveal({ children, className = "", delay = 0, as: Tag = "div", ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}

function Brand({ compact = false, light = false, setPath }) {
  return (
    <SmartLink className={`brand ${light ? "brand-light" : ""}`} href="/" setPath={setPath}>
      <img src="/assets/logos/npg-logo-red.svg" alt="NPG" />
      {!compact && <span>ENGENHARIA E CONSTRUÇÕES</span>}
    </SmartLink>
  );
}

function Button({ href, children, variant = "primary", icon, className = "", setPath }) {
  const content = (
    <>
      <span>{children}</span>
      {icon}
    </>
  );

  if (href.startsWith("/")) {
    return (
      <SmartLink className={`btn btn-${variant} ${className}`} href={href} setPath={setPath}>
        {content}
      </SmartLink>
    );
  }

  return (
    <a className={`btn btn-${variant} ${className}`} href={href}>
      {content}
    </a>
  );
}

function Header({ path, setPath }) {
  const [open, setOpen] = useState(false);
  const isActiveNav = (href) => path === href || (href === "/artigos" && path.startsWith("/artigos/"));

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand setPath={setPath} />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map(([label, href]) => {
            if (label === "Artigos") {
              return (
                <div className="nav-item nav-dropdown" key={label}>
                  <SmartLink
                    href={href}
                    setPath={setPath}
                    className={`nav-link ${isActiveNav(href) ? "is-active" : ""}`}
                  >
                    {label}
                    <IconChevronDown size={15} />
                  </SmartLink>
                  <div className="article-menu" aria-label="Artigos disponíveis">
                    {articles.map((article) => (
                      <SmartLink
                        href={`/artigos/${article.slug}`}
                        setPath={setPath}
                        key={article.slug}
                      >
                        <span>{article.tag}</span>
                        <strong>{article.title}</strong>
                      </SmartLink>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <SmartLink
                key={label}
                href={href}
                setPath={setPath}
                className={`nav-link ${isActiveNav(href) ? "is-active" : ""}`}
              >
                {label}
              </SmartLink>
            );
          })}
        </nav>
        <div className="header-actions">
          <a
            className="header-social"
            href="https://www.instagram.com/npg_engenharia/"
            aria-label="Instagram da NPG"
          >
            <IconBrandInstagram size={20} stroke={2} />
          </a>
          <Button href={whatsappUrl} variant="primary" icon={<IconBrandWhatsapp size={20} />}>
            WhatsApp
          </Button>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconX size={24} /> : <IconMenu2 size={24} />}
          </button>
        </div>
      </div>
      <div className={`mobile-panel ${open ? "is-open" : ""}`}>
        <nav aria-label="Navegação mobile">
          {navItems.map(([label, href]) => {
            if (label === "Artigos") {
              return (
                <div className="mobile-nav-group" key={label}>
                  <SmartLink href={href} setPath={setPath}>
                    {label}
                    <IconArrowRight size={18} />
                  </SmartLink>
                  <div className="mobile-articles-menu">
                    {articles.map((article) => (
                      <SmartLink
                        href={`/artigos/${article.slug}`}
                        setPath={setPath}
                        key={article.slug}
                      >
                        {article.tag}
                      </SmartLink>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <SmartLink key={label} href={href} setPath={setPath}>
                {label}
                <IconArrowRight size={18} />
              </SmartLink>
            );
          })}
        </nav>
        <Button href={whatsappUrl} variant="primary" icon={<IconBrandWhatsapp size={20} />}>
          Solicitar avaliação
        </Button>
      </div>
    </header>
  );
}

function Hero({ setPath }) {
  return (
    <section className="hero" id="inicio">
      <video
        className="hero-video"
        src={backgroundVideoSrc}
        poster={backgroundVideoPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <Reveal className="hero-copy">
          <p className="eyebrow">Sede em São Luís • Maranhão, Pará e Piauí</p>
          <h1>Engenharia para empresas, obras e reformas de responsabilidade</h1>
          <p className="hero-lead">
            Projetos, execuções, reformas e regularizações com precisão técnica,
            acompanhamento próximo e confiança em cada etapa.
          </p>
          <div className="hero-buttons">
            <Button href={whatsappUrl} variant="primary" icon={<IconBrandWhatsapp size={21} />}>
              Solicitar avaliação técnica
            </Button>
            <Button href="/solucoes" setPath={setPath} variant="ghost" icon={<IconArrowRight size={20} />}>
              Ver soluções
            </Button>
          </div>
        </Reveal>
        <Reveal className="hero-panel" delay={120}>
          <span>Atuação técnica desde 2010</span>
          <strong>Obras de pequeno, médio e grande porte</strong>
          <p>Uma engenharia presente para reduzir riscos e dar clareza ao cliente.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Authority() {
  return (
    <section className="authority" id="autoridade">
      <div className="container authority-grid">
        {authorityItems.map(([value, label], index) => (
          <Reveal className="authority-item" delay={index * 70} key={value}>
            <strong>{value}</strong>
            <span>{label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, text, center = false }) {
  return (
    <Reveal className={`section-intro ${center ? "center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

function SolutionsGrid({ limit, setPath }) {
  return (
    <div className="solutions-grid">
      {solutions.slice(0, limit || solutions.length).map((item, index) => {
        const ServiceIcon = item.icon;
        return (
          <Reveal className="service-card service-card-compact" delay={index * 70} key={item.title}>
            <div className="service-card-body">
              <div className="service-card-top">
                <IconWrap>
                  <ServiceIcon size={24} />
                </IconWrap>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.sales}</p>
              <strong>{item.proof}</strong>
              <div className="service-card-actions">
                <Button href={`/artigos/${item.slug}`} setPath={setPath} variant="primary" icon={<IconArrowRight size={18} />}>
                  Ler artigo
                </Button>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

function HomeSolutions({ setPath }) {
  return (
    <section className="section solutions home-summary-section">
      <div className="container home-summary-grid">
        <Reveal className="home-summary-copy">
          <p className="eyebrow">Soluções</p>
          <h2>O que a NPG resolve para empresas</h2>
          <p>
            Engenharia para organizar decisões importantes: construir, reformar,
            projetar, regularizar ou viabilizar uma construção financiada com mais
            segurança técnica.
          </p>
          <Button href="/solucoes" setPath={setPath} variant="primary" icon={<IconArrowRight size={20} />}>
            Ver soluções
          </Button>
        </Reveal>
        <div className="home-solution-list">
          {solutions.map((item, index) => {
            const ServiceIcon = item.icon;
            return (
              <Reveal className="home-solution-item" delay={index * 55} key={item.title}>
                <IconWrap>
                  <ServiceIcon size={23} />
                </IconWrap>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SolutionsPage({ setPath }) {
  return (
    <>
      <section className="section solutions page-section">
        <div className="container">
          <SectionIntro
            eyebrow="Frentes de atuação"
            title="Serviços de engenharia para obras que exigem confiança"
            text="Da análise inicial à execução, a NPG atua em projetos, obras, reformas e regularizações para empresas que precisam de precisão técnica e segurança."
          />
          <SolutionsGrid setPath={setPath} />
          <Reveal className="section-cta">
            <Button href="/contato" setPath={setPath} variant="primary" icon={<IconBrandWhatsapp size={20} />}>
              Solicitar avaliação técnica
            </Button>
          </Reveal>
        </div>
      </section>
      <Differentials setPath={setPath} />
    </>
  );
}

function Differentials({ setPath }) {
  return (
    <section className="section dark-section">
      <div className="container split-grid">
        <Reveal className="dark-copy">
          <p className="eyebrow">Por que escolher a NPG</p>
          <h2>Precisão técnica, parceria e experiência para decisões mais seguras</h2>
          <p>
            A NPG Engenharia reúne know-how, obras executadas em diferentes portes
            e atuação regional para atender empresas que não podem correr riscos
            com improviso, atraso ou baixa qualidade.
          </p>
          <ul className="check-list">
            {differentiators.map((item) => (
              <li key={item}>
                <IconShieldCheck size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Button href="/portfolio" setPath={setPath} variant="light" icon={<IconArrowRight size={20} />}>
            Conhecer obras realizadas
          </Button>
        </Reveal>
        <Reveal className="portrait-frame" delay={140}>
          <img
            src="/assets/images/02-diferenciais-autoridade-engenheiro-4x5.png"
            alt="Atendimento técnico da NPG em obra"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}

function PortfolioGrid({ limit }) {
  return (
    <div className="portfolio-grid">
      {portfolio.slice(0, limit || portfolio.length).map((item, index) => (
        <Reveal className="portfolio-card" delay={index * 70} key={item.title}>
          <div className="portfolio-card-media">
            <img src={item.image} alt="" loading="lazy" />
            <span>{item.location}</span>
          </div>
          <div className="portfolio-card-body">
            <span className="portfolio-category">{item.category}</span>
            <h3>{item.title}</h3>
            <p className="portfolio-role">{item.role}</p>
            <p className="portfolio-detail">{item.detail}</p>
            <div className="portfolio-result">
              <IconShieldCheck size={18} />
              <span>{item.result}</span>
            </div>
            <ul className="portfolio-points" aria-label={`Pontos do case ${item.title}`}>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function HomePortfolio({ setPath }) {
  return (
    <section className="section portfolio home-summary-section">
      <div className="container">
        <div className="home-portfolio-header">
          <SectionIntro
            eyebrow="Portfólio"
            title="Provas rápidas de capacidade técnica"
            text="Alguns trabalhos mostram como a NPG atua: projeto, execução, reforma e solução técnica aplicada ao contexto de cada obra."
          />
          <Reveal>
            <Button href="/portfolio" setPath={setPath} variant="primary" icon={<IconArrowRight size={20} />}>
              Ver portfólio completo
            </Button>
          </Reveal>
        </div>
        <div className="home-portfolio-strip">
          {portfolio.slice(0, 3).map((item, index) => (
            <Reveal className="home-portfolio-item" delay={index * 70} key={item.title}>
              <img src={item.image} alt="" loading="lazy" />
              <div>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioPage({ setPath }) {
  return (
    <>
      <section className="section portfolio page-section">
        <div className="container">
          <SectionIntro
            eyebrow="Cases"
            title="Obras, projetos e reformas realizadas pela NPG"
            text="Cada case mostra o que foi feito, o papel da NPG e como a engenharia contribuiu para uma obra mais segura, funcional e valorizada."
          />
          <PortfolioGrid />
          <Reveal className="section-cta">
            <Button href="/contato" setPath={setPath} variant="primary" icon={<IconBrandWhatsapp size={20} />}>
              Tenho uma obra para avaliar
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ClientsPage({ setPath }) {
  return (
    <>
      <section className="section clients page-section">
        <div className="container clients-layout">
          <div>
            <SectionIntro
              eyebrow="Segmentos"
              title="Atendimento para empresas que precisam de engenharia presente"
              text="Soluções técnicas para lojas, indústrias, comércios, unidades institucionais e empresas com demandas de pequeno, médio e grande porte."
            />
            <div className="segment-grid">
              {segments.map(([label, SegmentIcon], index) => (
                <Reveal className="segment-item" delay={index * 50} key={label}>
                  <IconWrap>
                    <SegmentIcon size={22} />
                  </IconWrap>
                  <span>{label}</span>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="clients-image" delay={120}>
            <img
              src="/assets/images/07-clientes-segmento-industrial-galpao-16x9.png"
              alt="Obra corporativa atendida pela NPG"
              loading="lazy"
            />
            <div className="image-caption">
              <IconChecklist size={19} />
              <span>Atuação voltada para empresas que precisam de obra segura, documentada e bem acompanhada.</span>
            </div>
          </Reveal>
        </div>
        <div className="container section-cta">
          <Button href="/contato" setPath={setPath} variant="primary" icon={<IconBrandWhatsapp size={20} />}>
            Falar sobre uma demanda empresarial
          </Button>
        </div>
      </section>
    </>
  );
}

function AboutPage({ setPath }) {
  return (
    <>
      <section className="section about page-section">
        <div className="container split-grid about-grid">
          <Reveal className="portrait-frame light-frame">
            <img
              src="/assets/images/03-sobre-engenheiro-natanael-4x5.png"
              alt="Engenheiro Natanael Gomes em ambiente técnico"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="about-copy" delay={140}>
            <p className="eyebrow">Institucional</p>
            <h2>NPG Engenharia & Construções</h2>
            <p>
              Uma engenharia construída sobre experiência, responsabilidade técnica
              e presença próxima em obras, projetos, reformas e regularizações.
            </p>
            <p>
              Nascida da experiência prática em engenharia e construção, a NPG consolidou atuação em projetos, reformas,
              regularizações e execuções de pequeno, médio e grande porte, atendendo
              empresas e clientes em São Luís, no Maranhão, Pará e Piauí.
            </p>
            <div className="signature">
              <strong>Engenheiro Natanael Gomes</strong>
              <span>NPG Engenharia & Construções</span>
            </div>
            <div className="section-cta">
              <Button href="/contato" setPath={setPath} variant="primary" icon={<IconBrandWhatsapp size={20} />}>
                Falar com a NPG
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
      <Authority />
    </>
  );
}

function ArticlesPage({ setPath }) {
  const [featuredArticle, ...secondaryArticles] = articles;

  return (
    <>
      <section className="section articles page-section">
        <div className="container">
          <SectionIntro
            eyebrow="Conteúdo técnico"
            title="Conteúdos técnicos para obras mais seguras"
            text="Informação objetiva para ajudar empresas a tomar melhores decisões antes de construir, reformar, regularizar ou financiar uma construção."
          />
          <div className="articles-index">
            <Reveal className="featured-article-card">
              <SmartLink href={`/artigos/${featuredArticle.slug}`} setPath={setPath}>
                <img src={featuredArticle.image} alt="" loading="lazy" />
                <div>
                  <span>{featuredArticle.tag}</span>
                  <h3>{featuredArticle.title}</h3>
                  <p>{featuredArticle.excerpt}</p>
                  <ul aria-label={`Tópicos do artigo ${featuredArticle.title}`}>
                    {featuredArticle.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                  <strong>
                    Ler artigo em destaque
                    <IconArrowRight size={18} />
                  </strong>
                </div>
              </SmartLink>
            </Reveal>
            <div className="article-list-grid">
              {secondaryArticles.map((article, index) => (
                <Reveal className="article-list-card" delay={index * 70} key={article.title}>
                  <SmartLink href={`/artigos/${article.slug}`} setPath={setPath}>
                    <img src={article.image} alt="" loading="lazy" />
                    <div>
                      <span>{article.tag}</span>
                      <h3>{article.title}</h3>
                      <p>{article.excerpt}</p>
                      <strong>
                        Ler artigo
                        <IconArrowRight size={17} />
                      </strong>
                    </div>
                  </SmartLink>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ArticlePage({ article, setPath }) {
  if (!article) {
    return <NotFound setPath={setPath} />;
  }

  return (
    <article className="section article-page page-section">
      <div className="container article-page-grid">
        <Reveal className="article-page-main">
          <p className="eyebrow">{article.tag}</p>
          <h1>{article.title}</h1>
          <p className="article-excerpt">{article.excerpt}</p>
          <img src={article.image} alt="" loading="lazy" />
          <div className="article-body">
            {article.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </section>
            ))}
          </div>
        </Reveal>
        <Reveal className="article-aside" delay={120}>
          <h2>Pontos principais</h2>
          <ul>
            {article.topics.map((topic) => (
              <li key={topic}>
                <IconChecklist size={18} />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
          <Button href="/contato" setPath={setPath} variant="primary" icon={<IconBrandWhatsapp size={20} />}>
            Conversar com a NPG
          </Button>
        </Reveal>
      </div>
    </article>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq">
      <div className="container faq-layout">
        <SectionIntro
          eyebrow="Dúvidas"
          title="Perguntas frequentes antes da primeira avaliação"
          text="Respostas rápidas para empresas que estão avaliando uma obra, reforma, projeto ou regularização."
        />
        <div className="faq-list">
          {faqItems.map(([question, answer], index) => (
            <Reveal className="faq-item" delay={index * 60} key={question}>
              <button type="button" onClick={() => setOpenIndex(openIndex === index ? -1 : index)}>
                <span>{question}</span>
                <IconChevronDown size={20} />
              </button>
              <div className={openIndex === index ? "faq-answer is-open" : "faq-answer"}>
                <p>{answer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <>
      <Contact />
      <FAQ />
    </>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    location: "",
    demand: "",
    message: "",
  });

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      "Olá, vim pelo site da NPG Engenharia e gostaria de solicitar uma avaliação técnica.",
      `Nome: ${formData.name || "Não informado"}`,
      `Empresa: ${formData.company || "Não informado"}`,
      `Cidade/estado: ${formData.location || "Não informado"}`,
      `Tipo de demanda: ${formData.demand || "Não informado"}`,
      `Mensagem: ${formData.message || "Não informado"}`,
    ].join("\n");

    window.location.href = `https://wa.me/5599984011330?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="section contact page-section">
      <div className="container contact-layout">
        <Reveal className="contact-copy">
          <p className="eyebrow">Solicitação técnica</p>
          <h2>Envie os dados da sua demanda</h2>
          <p>
            Compartilhe o tipo de obra, cidade, empresa e necessidade técnica.
            A NPG avalia o cenário para indicar o caminho mais seguro.
          </p>
          <div className="contact-actions">
            <Button href={whatsappUrl} variant="primary" icon={<IconBrandWhatsapp size={21} />}>
              Enviar mensagem pelo WhatsApp
            </Button>
            <a className="contact-line" href="mailto:contato@npgengenharia.com">
              <IconMail size={20} />
              contato@npgengenharia.com
            </a>
            <a className="contact-line" href="https://www.instagram.com/npg_engenharia/">
              <IconBrandInstagram size={20} />
              @npg_engenharia
            </a>
          </div>
        </Reveal>
        <Reveal className="contact-card" delay={120}>
          <form onSubmit={handleSubmit}>
            <label>
              Nome
              <input
                type="text"
                name="name"
                placeholder="Seu nome"
                value={formData.name}
                onChange={handleFieldChange}
              />
            </label>
            <label>
              Empresa
              <input
                type="text"
                name="company"
                placeholder="Nome da empresa"
                value={formData.company}
                onChange={handleFieldChange}
              />
            </label>
            <label>
              Cidade e estado
              <input
                type="text"
                name="location"
                placeholder="São Luís/MA"
                value={formData.location}
                onChange={handleFieldChange}
              />
            </label>
            <label>
              Tipo de demanda
              <select
                name="demand"
                value={formData.demand}
                onChange={handleFieldChange}
              >
                <option value="" disabled>
                  Selecione
                </option>
                <option value="Execução de obra">Execução de obra</option>
                <option value="Reformas comerciais e institucionais">Reformas comerciais e institucionais</option>
                <option value="Projetos estruturais e complementares">Projetos estruturais e complementares</option>
                <option value="Regularização de imóveis">Regularização de imóveis</option>
                <option value="Construções financiadas">Construções financiadas</option>
              </select>
            </label>
            <label className="full">
              Mensagem
              <textarea
                name="message"
                placeholder="Conte um pouco sobre a obra ou necessidade técnica"
                value={formData.message}
                onChange={handleFieldChange}
              />
            </label>
            <button className="btn btn-primary" type="submit">
              <span>Enviar solicitação</span>
              <IconArrowRight size={20} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function HomeCta({ setPath }) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <Reveal>
          <p className="eyebrow">Próximo passo</p>
          <h2>Uma conversa técnica para entender sua obra</h2>
          <p>
            A NPG atende empresas e clientes no Maranhão, Pará e Piauí a partir
            da sede em São Luís.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <Button href="/contato" setPath={setPath} variant="light" icon={<IconPhoneCall size={20} />}>
            Solicitar avaliação técnica
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function HomePage({ setPath }) {
  return (
    <>
      <Hero setPath={setPath} />
      <Authority />
      <PremiumStatement setPath={setPath} />
      <HomeSolutions setPath={setPath} />
      <HomePortfolio setPath={setPath} />
      <HomeCta setPath={setPath} />
    </>
  );
}

function PremiumStatement({ setPath }) {
  const statementVideoRef = useRef(null);
  const hasSetInitialTime = useRef(false);

  useEffect(() => {
    const video = statementVideoRef.current;
    if (!video) return undefined;

    const startAtOffset = () => {
      if (hasSetInitialTime.current || !Number.isFinite(video.duration) || video.duration <= 50) {
        return;
      }
      hasSetInitialTime.current = true;
      video.currentTime = 50;
    };

    if (video.readyState >= 1) {
      startAtOffset();
      return undefined;
    }

    video.addEventListener("loadedmetadata", startAtOffset);
    return () => video.removeEventListener("loadedmetadata", startAtOffset);
  }, []);

  return (
    <section className="premium-statement">
      <div className="premium-statement-media">
        <video
          ref={statementVideoRef}
          src={backgroundVideoSrc}
          poster={backgroundVideoPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>
      <div className="container premium-statement-content">
        <Reveal>
          <p className="eyebrow">Engenharia presente</p>
          <h2>Obra não é lugar para improviso</h2>
        </Reveal>
        <Reveal delay={120}>
          <p>
            A NPG atua para transformar demandas técnicas em decisões mais claras:
            projeto, execução, reforma e regularização com acompanhamento próximo
            e compromisso com a qualidade.
          </p>
          <Button href="/sobre" setPath={setPath} variant="light" icon={<IconArrowRight size={20} />}>
            Conhecer a NPG
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ setPath }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand light setPath={setPath} />
          <p>
            Engenharia para empresas, obras, reformas, projetos e regularizações,
            com sede em São Luís e atuação no Maranhão, Pará e Piauí.
          </p>
        </div>
        <div>
          <h3>Contato</h3>
          <a href={whatsappUrl}>
            <IconBrandWhatsapp size={19} />
            +55 99 98401-1330
          </a>
          <a href="mailto:contato@npgengenharia.com">
            <IconMail size={19} />
            contato@npgengenharia.com
          </a>
          <a href="https://www.instagram.com/npg_engenharia/">
            <IconBrandInstagram size={19} />
            @npg_engenharia
          </a>
        </div>
        <div>
          <h3>Atuação</h3>
          <p>
            <IconMap2 size={19} />
            Sede em São Luís/MA
          </p>
          <p>
            <IconMapPin size={19} />
            Maranhão, Pará e Piauí
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 NPG Engenharia & Construções.</span>
        <SmartLink href="/contato" setPath={setPath}>
          Solicitar avaliação técnica
        </SmartLink>
      </div>
    </footer>
  );
}

function NotFound({ setPath }) {
  return (
    <section className="section not-found page-section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">NPG Engenharia</p>
          <h1>Página não encontrada</h1>
          <p>Volte para o início ou acesse uma das áreas principais do site.</p>
          <Button href="/" setPath={setPath} variant="primary" icon={<IconArrowRight size={20} />}>
            Voltar para o início
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const [path, setPath] = usePath();
  const articleRoutes = Object.fromEntries(
    articles.map((article) => [
      `/artigos/${article.slug}`,
      <ArticlePage article={article} setPath={setPath} />,
    ]),
  );

  const pages = {
    "/": <HomePage setPath={setPath} />,
    "/solucoes": <SolutionsPage setPath={setPath} />,
    "/portfolio": <PortfolioPage setPath={setPath} />,
    "/clientes": <ClientsPage setPath={setPath} />,
    "/artigos": <ArticlesPage setPath={setPath} />,
    "/sobre": <AboutPage setPath={setPath} />,
    "/contato": <ContactPage setPath={setPath} />,
    ...articleRoutes,
  };

  return (
    <>
      <Header path={path} setPath={setPath} />
      <main>{pages[path] || <NotFound setPath={setPath} />}</main>
      <Footer setPath={setPath} />
      <a className="floating-whatsapp" href={whatsappUrl} aria-label="Falar com a NPG no WhatsApp">
        <IconBrandWhatsapp size={24} />
      </a>
    </>
  );
}
