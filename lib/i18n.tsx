"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

export type Locale = "pt" | "en";

type Messages = Record<string, string>;

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("pt");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("locale");
    if (saved === "pt" || saved === "en") {
      setLocale(saved);
      document.documentElement.lang = saved === "pt" ? "pt-BR" : "en";
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("locale", locale);
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale, hydrated]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: messages[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const messages = {
  pt: {
    // Header
    headerContact: "Contato",

    // Hero
    heroTitle1: "Consultor de Tecnologia",
    heroTitle2: "Arquiteto e Engenheiro de Software & IA",
    heroSubtitle: "Consultoria Estratégica e Design de Sistemas Inteligentes",
    heroLocation: "Curitiba, PR — Brasil",

    // About
    aboutHeading: "Sobre.",
    aboutP1:
      "Atuo no desenvolvimento de software desde 2010, construindo uma trajetória que une a vivência prática da infraestrutura à sofisticação da arquitetura de sistemas. Sou graduado em Análise e Desenvolvimento de Sistemas e pós-graduado em Arquitetura de Software, formação que sustenta minha visão sobre como estruturar soluções digitais resilientes.",
    aboutP2:
      "Minha experiência profissional percorre desde o suporte técnico e helpdesk até o desenvolvimento .NET e mobile (Android). Desde 2018, consolidei minha atuação como Full Stack com foco em Back-end, especializando-me em sistemas de alta performance e escalabilidade.",
    aboutP3: "Domínio técnico em todo o ciclo de vida de software, incluindo:",
    aboutSkill1Label: "Arquitetura e Escala:",
    aboutSkill1:
      "Design de APIs, Mensageria, Cache, Bancos de Dados (SQL/NoSQL) e Refatoração de sistemas legados.",
    aboutSkill2Label: "Engenharia e Qualidade:",
    aboutSkill2: "Cloud Computing, DevOps, TDD e Observabilidade.",
    aboutSkill3Label: "Engenharia de IA:",
    aboutSkill3:
      "RAG, Evals, Engenharia de Contexto, Skills, Tools, MCPs, Agentes Inteligentes e Arquiteturas de Automação.",
    aboutP4:
      "Atualmente, direciono esse background de engenharia para a Engenharia de IA, unindo o rigor da arquitetura de software tradicional ao potencial da IA Generativa para transformar fluxos operacionais.",

    // Projects
    projectsHeading: "Projetos.",

    dealDeskDate: "2025 — Presente · PINE + A4 Tech + Datasoul",
    dealDeskDesc:
      "Produto próprio desenvolvido em parceria com a A4 Tech e a Datasoul. Plataforma integrada à API Oficial do WhatsApp, projetada para qualificar leads de forma totalmente automática com IA generativa.",
    dealDeskP1:
      "O fluxo é direto: uma campanha de marketing na Meta, Google ou outra plataforma gera um contato — o sistema intercepta a mensagem em tempo real e inicia a interação de forma autônoma. O agente realiza a qualificação completa do lead, atualiza o CRM e oferece suporte multimodal, entendendo e respondendo a texto, áudio, imagens, PDFs e vídeos.",

    pinePlatformDate: "2025 — Presente · PINE",
    pinePlatformDesc:
      "Boilerplate proprietário para criação de plataformas de IA personalizadas. Funciona como ponto de partida para clientes que precisam de agentes inteligentes sob medida — com uma versão aberta para experimentação.",
    pinePlatformP1:
      "O sistema integra base de conhecimento com busca semântica, consultas em linguagem natural a bancos SQL, conexões diretas com ERPs e CRMs e ferramentas embarcadas como pesquisa web e análise de conteúdo. Arquitetura multi-tenant com controle granular de acesso, suporte a múltiplos provedores de IA (OpenAI, Anthropic, Google, OpenRouter) e infraestrutura totalmente configurável.",

    slimPassDate: "2024 — Presente · PINE",
    slimPassDesc:
      "Plataforma completa para startup de saúde focada em emagrecimento com acompanhamento multidisciplinar. O primeiro desafio foi substituir o Salesforce, que não atendia às necessidades operacionais da gestão de atendimentos clínicos.",
    slimPassP1:
      "Desenvolvi o sistema completo — frontend React, backend Node.js, PostgreSQL — cobrindo gestão de pacientes, tratamentos, consultas, prescrições e anotações clínicas. Também construí um painel para instituições parceiras acompanharem métricas e dados de tratamento em tempo real.",
    slimPassP2:
      "O ponto de virada foi a automação de atendimento via WhatsApp com IA generativa. A primeira versão, feita com N8N, esbarrou rápido nas limitações das receitas de bolo. Foi ali que entendi a complexidade real de trabalhar com IA — e fui buscar conhecimento de verdade para resolver desafios que soluções prontas não davam conta. Reescrevi tudo com LangChain e LangGraph, integrando via Evolution API um agente LLM capaz de interpretar mensagens, identificar intenções e executar ações: lembretes de consulta, confirmação e reagendamento, pesquisas NPS, atualização de status e escalonamento para atendimento humano.",
    slimPassP3:
      "Arquitetura: RabbitMQ, Redis (cache e memória do LLM), MongoDB (dados contextuais), Chatwoot (gestão WhatsApp). Infraestrutura em Hetzner Cloud com Coolify, monitorada com Prometheus, Grafana e Loki.",

    // Experience
    experienceHeading: "Experiência.",

    exp1Date: "2025 — Presente",
    exp1Title: "Fundador — PINE",
    exp1Desc:
      "Consultoria estratégica de tecnologia e design de sistemas inteligentes. Arquitetura de soluções de IA sob medida para empresas que buscam eficiência operacional através de agentes inteligentes e automação.",

    exp2Date: "2021 — Presente",
    exp2Title: "Senior Software Engineer — Stefanini Brasil",
    exp2Desc:
      "Engenheiro de Software Sênior no projeto NIU, um ecossistema de soluções para o varejo que integra e-commerce, PDV, back-office, fiscal, dados e muito mais. Principal frente de atuação no back-office — novas features, melhorias contínuas, refinamentos e code reviews. Suporte próximo ao tech lead e mentoria de desenvolvedores menos experientes. Nos últimos meses, dedicação a iniciativas estratégicas de contenção de riscos e sustentação, com foco em escalabilidade, performance e resiliência.",

    exp3Date: "2018 — 2021",
    exp3Title: "Software Engineer — Opala Studios",
    exp3Desc:
      "Full Stack com foco em backend. Responsável pelo backend de diversos projetos, incluindo o SuperPads — aplicativo com mais de 50 milhões de downloads e tráfego global, onde aprendi a lidar com cache, escalabilidade e performance. Aprofundamento em Docker, Kubernetes, CI/CD, computação em nuvem, serverless e monitoramento. Atuação direta com CTO e tech lead em definições de arquitetura, prioridades e melhorias técnicas. Consolidação de práticas de TDD integradas a pipelines de CI/CD.",

    exp4Date: "2016 — 2017",
    exp4Title: "Mobile Engineer — PlugApps",
    exp4Desc:
      "Responsável pelo desenvolvimento do aplicativo de mensagens Zuk para Android, voltado para empresas — antes mesmo do lançamento do WhatsApp Business. Aprofundei-me em comunicação peer-to-peer com WebRTC e atuei como responsável técnico por um produto inovador dentro de uma startup em fase inicial.",

    exp5Date: "2013 — 2015",
    exp5Title: "Web Developer — .NET",
    exp5Desc:
      "Atuei em diferentes empresas (Tray Corp, EBS Sistemas, Pollysoft, BRQ) desenvolvendo aplicações web com HTML, CSS, JavaScript e C# .NET. Participei de migrações de sistemas legados, desenvolvimento de plataformas de logística e ferramentas de e-commerce — experiências que consolidaram minha base técnica e me expuseram a setores como bancário, contábil e comércio eletrônico.",

    exp6Date: "2011 — 2012",
    exp6Title: "Suporte Técnico & Helpdesk",
    exp6Desc:
      "Início da trajetória em tecnologia, atuando no Tribunal de Justiça do Paraná com suporte ao sistema Projudi e na Wipro com suporte técnico de infraestrutura — formatação, manutenção de rede, VoIP e participação na implementação da ISO 27001.",

    // Education
    educationHeading: "Formação.",

    edu1Date: "2023 — 2024",
    edu1Title: "Pós-Graduação em Arquitetura de Software",
    edu1Institution: "FIAP",

    edu2Date: "2019 — 2022",
    edu2Title: "Análise e Desenvolvimento de Sistemas",
    edu2Institution: "Universidade Positivo",

    edu3Date: "2015",
    edu3Title: "BEPiD — Brazil Educational Program for iOS Development",
    edu3Institution: "Pontifícia Universidade Católica do Paraná",

    edu4Date: "2007 — 2009",
    edu4Title: "Técnico em Informática",
    edu4Institution: "Faculdade de Tecnologia Opet",

    // Skills
    skillsHeading: "Habilidades.",
    skillCat1: "Engenharia de IA",
    skillCat2: "Back-end & Infra",
    skillCat3: "Front-end & Arquitetura",
    skillContextEngineering: "Engenharia de Contexto",
    skillMessaging: "RabbitMQ / Mensageria",
    skillObservability: "Observabilidade (Prometheus, Grafana)",
    skillSoftwareArch: "Arquitetura de Software",
    skillAPIDesign: "Design de APIs",
    skillDistributed: "Sistemas Distribuídos",

    // Contact
    contactHeading: "Vamos conversar.",
    contactSubtitle: "Interessado em colaborar ou saber mais? Entre em contato.",
    contactEmail: "Enviar E-mail",

    // PDF
    pdfDownload: "PDF ↓",
    pdfAriaLabel: "Baixar currículo em PDF",

    // Footer
    footerName: "Felipe Antero — 2026",
  },

  en: {
    // Header
    headerContact: "Contact",

    // Hero
    heroTitle1: "Technology Consultant",
    heroTitle2: "Software & AI Architect and Engineer",
    heroSubtitle:
      "Strategic Consulting and Intelligent Systems Design",
    heroLocation: "Curitiba, PR — Brazil",

    // About
    aboutHeading: "About.",
    aboutP1:
      "I have been working in software development since 2010, building a career that bridges hands-on infrastructure experience with the sophistication of systems architecture. I hold a degree in Systems Analysis and Development and a postgraduate degree in Software Architecture, a background that grounds my vision on how to structure resilient digital solutions.",
    aboutP2:
      "My professional experience ranges from technical support and helpdesk to .NET and mobile development (Android). Since 2018, I have consolidated my work as a Full Stack developer focused on Back-end, specializing in high-performance and scalable systems.",
    aboutP3:
      "Technical command across the entire software lifecycle, including:",
    aboutSkill1Label: "Architecture & Scale:",
    aboutSkill1:
      "API Design, Messaging, Caching, Databases (SQL/NoSQL), and Legacy System Refactoring.",
    aboutSkill2Label: "Engineering & Quality:",
    aboutSkill2: "Cloud Computing, DevOps, TDD, and Observability.",
    aboutSkill3Label: "AI Engineering:",
    aboutSkill3:
      "RAG, Evals, Context Engineering, Skills, Tools, MCPs, Intelligent Agents, and Automation Architectures.",
    aboutP4:
      "Currently, I channel this engineering background into AI Engineering, merging the rigor of traditional software architecture with the potential of Generative AI to transform operational workflows.",

    // Projects
    projectsHeading: "Projects.",

    dealDeskDate: "2025 — Present · PINE + A4 Tech + Datasoul",
    dealDeskDesc:
      "In-house product developed in partnership with A4 Tech and Datasoul. A platform integrated with the Official WhatsApp API, designed to fully qualify leads automatically using generative AI.",
    dealDeskP1:
      "The flow is straightforward: a marketing campaign on Meta, Google, or another platform generates a contact — the system intercepts the message in real time and starts the interaction autonomously. The agent performs full lead qualification, updates the CRM, and provides multimodal support, understanding and responding to text, audio, images, PDFs, and videos.",

    pinePlatformDate: "2025 — Present · PINE",
    pinePlatformDesc:
      "Proprietary boilerplate for creating custom AI platforms. Serves as a starting point for clients who need tailored intelligent agents — with an open version for experimentation.",
    pinePlatformP1:
      "The system integrates a knowledge base with semantic search, natural language queries to SQL databases, direct connections to ERPs and CRMs, and embedded tools like web search and content analysis. Multi-tenant architecture with granular access control, support for multiple AI providers (OpenAI, Anthropic, Google, OpenRouter), and fully configurable infrastructure.",

    slimPassDate: "2024 — Present · PINE",
    slimPassDesc:
      "Complete platform for a health startup focused on weight loss with multidisciplinary care. The first challenge was replacing Salesforce, which did not meet the operational needs of clinical care management.",
    slimPassP1:
      "I developed the complete system — React frontend, Node.js backend, PostgreSQL — covering patient management, treatments, appointments, prescriptions, and clinical notes. I also built a dashboard for partner institutions to track metrics and treatment data in real time.",
    slimPassP2:
      "The turning point was automating customer service via WhatsApp with generative AI. The first version, built with N8N, quickly hit the limitations of cookie-cutter recipes. That's when I understood the real complexity of working with AI — and went after real knowledge to solve challenges that off-the-shelf solutions couldn't handle. I rewrote everything with LangChain and LangGraph, integrating via Evolution API an LLM agent capable of interpreting messages, identifying intents, and executing actions: appointment reminders, confirmation and rescheduling, NPS surveys, status updates, and escalation to human support.",
    slimPassP3:
      "Architecture: RabbitMQ, Redis (cache and LLM memory), MongoDB (contextual data), Chatwoot (WhatsApp management). Infrastructure on Hetzner Cloud with Coolify, monitored with Prometheus, Grafana, and Loki.",

    // Experience
    experienceHeading: "Experience.",

    exp1Date: "2025 — Present",
    exp1Title: "Founder — PINE",
    exp1Desc:
      "Strategic technology consulting and intelligent systems design. Tailored AI solution architecture for companies seeking operational efficiency through intelligent agents and automation.",

    exp2Date: "2021 — Present",
    exp2Title: "Senior Software Engineer — Stefanini Brasil",
    exp2Desc:
      "Senior Software Engineer on the NIU project, a retail solutions ecosystem integrating e-commerce, POS, back-office, tax, data, and more. Main focus on back-office — new features, continuous improvements, refinements, and code reviews. Close support to the tech lead and mentoring of junior developers. In recent months, dedicated to strategic risk mitigation and sustaining initiatives, focused on scalability, performance, and resilience.",

    exp3Date: "2018 — 2021",
    exp3Title: "Software Engineer — Opala Studios",
    exp3Desc:
      "Full Stack with a focus on backend. Responsible for the backend of multiple projects, including SuperPads — an app with over 50 million downloads and global traffic, where I learned to handle caching, scalability, and performance. Deep dive into Docker, Kubernetes, CI/CD, cloud computing, serverless, and monitoring. Worked directly with the CTO and tech lead on architecture decisions, priorities, and technical improvements. Consolidated TDD practices integrated into CI/CD pipelines.",

    exp4Date: "2016 — 2017",
    exp4Title: "Mobile Engineer — PlugApps",
    exp4Desc:
      "Responsible for developing the Zuk messaging app for Android, targeting businesses — even before WhatsApp Business launched. I deepened my knowledge of peer-to-peer communication with WebRTC and served as the technical lead for an innovative product within an early-stage startup.",

    exp5Date: "2013 — 2015",
    exp5Title: "Web Developer — .NET",
    exp5Desc:
      "Worked at several companies (Tray Corp, EBS Sistemas, Pollysoft, BRQ) developing web applications with HTML, CSS, JavaScript, and C# .NET. Participated in legacy system migrations, logistics platform development, and e-commerce tools — experiences that solidified my technical foundation and exposed me to sectors such as banking, accounting, and e-commerce.",

    exp6Date: "2011 — 2012",
    exp6Title: "Technical Support & Helpdesk",
    exp6Desc:
      "Start of my technology career, working at the Paraná Court of Justice supporting the Projudi system and at Wipro with infrastructure technical support — formatting, network maintenance, VoIP, and participation in ISO 27001 implementation.",

    // Education
    educationHeading: "Education.",

    edu1Date: "2023 — 2024",
    edu1Title: "Postgraduate in Software Architecture",
    edu1Institution: "FIAP",

    edu2Date: "2019 — 2022",
    edu2Title: "Systems Analysis and Development",
    edu2Institution: "Universidade Positivo",

    edu3Date: "2015",
    edu3Title: "BEPiD — Brazil Educational Program for iOS Development",
    edu3Institution: "Pontifícia Universidade Católica do Paraná",

    edu4Date: "2007 — 2009",
    edu4Title: "IT Technician",
    edu4Institution: "Faculdade de Tecnologia Opet",

    // Skills
    skillsHeading: "Skills.",
    skillCat1: "AI Engineering",
    skillCat2: "Back-end & Infra",
    skillCat3: "Front-end & Architecture",
    skillContextEngineering: "Context Engineering",
    skillMessaging: "RabbitMQ / Messaging",
    skillObservability: "Observability (Prometheus, Grafana)",
    skillSoftwareArch: "Software Architecture",
    skillAPIDesign: "API Design",
    skillDistributed: "Distributed Systems",

    // Contact
    contactHeading: "Let's talk.",
    contactSubtitle:
      "Interested in collaborating or learning more? Get in touch.",
    contactEmail: "Send E-mail",

    // PDF
    pdfDownload: "PDF ↓",
    pdfAriaLabel: "Download resume as PDF",

    // Footer
    footerName: "Felipe Antero — 2026",
  },
} as const;
