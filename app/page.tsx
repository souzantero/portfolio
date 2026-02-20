import { Logo } from "@/components/logo";

export default function CVPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-foreground/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Logo size="md" />
          <a
            href="#contato"
            className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity"
          >
            Contato
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="py-28 md:py-40">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <img
              src="/avatar.jpeg"
              alt="Felipe Antero"
              className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto object-cover border-2 border-foreground/10"
            />
            <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-tight">
              Consultor de Tecnologia
              <br />
              <span className="text-foreground/60">
                Arquiteto e Engenheiro de Software & IA
              </span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              Consultoria Estratégica e Design de Sistemas Inteligentes
            </p>
            <p className="text-sm uppercase tracking-widest text-foreground/30">
              Curitiba, PR — Brasil
            </p>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="py-28 md:py-40 border-t border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Sobre.
            </h2>
            <div className="space-y-6 text-lg text-foreground/60 leading-relaxed">
              <p>
                Atuo no desenvolvimento de software desde 2010, construindo uma
                trajetória que une a vivência prática da infraestrutura à
                sofisticação da arquitetura de sistemas. Sou graduado em
                Análise e Desenvolvimento de Sistemas e pós-graduado em
                Arquitetura de Software, formação que sustenta minha visão
                sobre como estruturar soluções digitais resilientes.
              </p>
              <p>
                Minha experiência profissional percorre desde o suporte técnico
                e helpdesk até o desenvolvimento .NET e mobile (Android). Desde
                2018, consolidei minha atuação como Full Stack com foco em
                Back-end, especializando-me em sistemas de alta performance e
                escalabilidade.
              </p>
              <p>
                Domínio técnico em todo o ciclo de vida de software, incluindo:
              </p>
              <p>
                <span className="text-foreground/80 font-medium">
                  Arquitetura e Escala:
                </span>{" "}
                Design de APIs, Mensageria, Cache, Bancos de Dados (SQL/NoSQL)
                e Refatoração de sistemas legados.
              </p>
              <p>
                <span className="text-foreground/80 font-medium">
                  Engenharia e Qualidade:
                </span>{" "}
                Cloud Computing, DevOps, TDD e Observabilidade.
              </p>
              <p>
                <span className="text-foreground/80 font-medium">
                  Engenharia de IA:
                </span>{" "}
                RAG, Evals, Engenharia de Contexto, Skills, Tools, MCPs,
                Agentes Inteligentes e Arquiteturas de Automação.
              </p>
              <p>
                Atualmente, direciono esse background de engenharia para a
                Engenharia de IA, unindo o rigor da arquitetura de software
                tradicional ao potencial da IA Generativa para transformar
                fluxos operacionais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projetos */}
      <section className="py-28 md:py-40 border-t border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Projetos.
            </h2>
            <div className="space-y-16">
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                    2025 — Presente · PINE + A4 Tech + Datasoul
                  </p>
                  <h3 className="text-xl font-bold">
                    <a
                      href="https://app.dealdesk.com.br/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-60 transition-opacity"
                    >
                      Deal Desk ↗
                    </a>
                  </h3>
                  <p className="text-lg text-foreground/60 leading-relaxed">
                    Produto próprio desenvolvido em parceria com a A4 Tech e a
                    Datasoul. Plataforma integrada à API Oficial do WhatsApp,
                    projetada para qualificar leads de forma totalmente
                    automática com IA generativa.
                  </p>
                </div>
                <div className="space-y-4 text-lg text-foreground/60 leading-relaxed">
                  <p>
                    O fluxo é direto: uma campanha de marketing na Meta, Google
                    ou outra plataforma gera um contato — o sistema intercepta
                    a mensagem em tempo real e inicia a interação de forma
                    autônoma. O agente realiza a qualificação completa do lead,
                    atualiza o CRM e oferece suporte multimodal, entendendo e
                    respondendo a texto, áudio, imagens, PDFs e vídeos.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "FastAPI",
                    "LangChain",
                    "LangGraph",
                    "LLM",
                    "PostgreSQL",
                    "Redis",
                    "WhatsApp API",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-semibold uppercase tracking-widest text-foreground/40 border border-foreground/10 px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                    2025 — Presente · PINE
                  </p>
                  <h3 className="text-xl font-bold">
                    <a
                      href="https://pine.net.br/platform"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-60 transition-opacity"
                    >
                      PINE Platform ↗
                    </a>
                  </h3>
                  <p className="text-lg text-foreground/60 leading-relaxed">
                    Boilerplate proprietário para criação de plataformas de IA
                    personalizadas. Funciona como ponto de partida para
                    clientes que precisam de agentes inteligentes sob medida —
                    com uma versão aberta para experimentação.
                  </p>
                </div>
                <div className="space-y-4 text-lg text-foreground/60 leading-relaxed">
                  <p>
                    O sistema integra base de conhecimento com busca semântica,
                    consultas em linguagem natural a bancos SQL, conexões
                    diretas com ERPs e CRMs e ferramentas embarcadas como
                    pesquisa web e análise de conteúdo. Arquitetura
                    multi-tenant com controle granular de acesso, suporte a
                    múltiplos provedores de IA (OpenAI, Anthropic, Google,
                    OpenRouter) e infraestrutura totalmente configurável.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "React",
                    "TypeScript",
                    "Next.js",
                    "FastAPI",
                    "PostgreSQL",
                    "LangChain",
                    "LangGraph",
                    "RAG",
                    "Multi-tenant",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-semibold uppercase tracking-widest text-foreground/40 border border-foreground/10 px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                    2024 — Presente · PINE
                  </p>
                  <h3 className="text-xl font-bold">
                    <a
                      href="https://slimpass.com.br/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-60 transition-opacity"
                    >
                      SlimPass ↗
                    </a>
                  </h3>
                  <p className="text-lg text-foreground/60 leading-relaxed">
                    Plataforma completa para startup de saúde focada em
                    emagrecimento com acompanhamento multidisciplinar. O
                    primeiro desafio foi substituir o Salesforce, que não
                    atendia às necessidades operacionais da gestão de
                    atendimentos clínicos.
                  </p>
                </div>
                <div className="space-y-4 text-lg text-foreground/60 leading-relaxed">
                  <p>
                    Desenvolvi o sistema completo — frontend React, backend
                    Node.js, PostgreSQL — cobrindo gestão de pacientes,
                    tratamentos, consultas, prescrições e anotações clínicas.
                    Também construí um painel para instituições parceiras
                    acompanharem métricas e dados de tratamento em tempo real.
                  </p>
                  <p>
                    O ponto de virada foi a automação de atendimento via
                    WhatsApp com IA generativa. A primeira versão, feita com
                    N8N, esbarrou rápido nas limitações das receitas de bolo.
                    Foi ali que entendi a complexidade real de trabalhar com IA
                    — e fui buscar conhecimento de verdade para resolver
                    desafios que soluções prontas não davam conta. Reescrevi
                    tudo com LangChain e LangGraph, integrando via Evolution
                    API um agente LLM capaz de interpretar mensagens,
                    identificar intenções e executar ações: lembretes de
                    consulta, confirmação e reagendamento, pesquisas NPS,
                    atualização de status e escalonamento para atendimento
                    humano.
                  </p>
                  <p>
                    Arquitetura: RabbitMQ, Redis (cache e memória do LLM),
                    MongoDB (dados contextuais), Chatwoot (gestão WhatsApp).
                    Infraestrutura em Hetzner Cloud com Coolify, monitorada com
                    Prometheus, Grafana e Loki.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "TypeScript",
                    "Node.js",
                    "Python",
                    "LangChain",
                    "LangGraph",
                    "LangSmith",
                    "AI Agents",
                    "LLM",
                    "DevOps",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-semibold uppercase tracking-widest text-foreground/40 border border-foreground/10 px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiência */}
      <section className="py-28 md:py-40 border-t border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Experiência.
            </h2>
            <div className="space-y-16">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2025 — Presente
                </p>
                <h3 className="text-xl font-bold">
                  Fundador — PINE
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Consultoria estratégica de tecnologia e design de sistemas
                  inteligentes. Arquitetura de soluções de IA sob medida para
                  empresas que buscam eficiência operacional através de agentes
                  inteligentes e automação.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2021 — Presente
                </p>
                <h3 className="text-xl font-bold">
                  Senior Software Engineer — Stefanini Brasil
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Engenheiro de Software Sênior no projeto NIU, um ecossistema
                  de soluções para o varejo que integra e-commerce, PDV,
                  back-office, fiscal, dados e muito mais. Principal frente de
                  atuação no back-office — novas features, melhorias contínuas,
                  refinamentos e code reviews. Suporte próximo ao tech lead e
                  mentoria de desenvolvedores menos experientes. Nos últimos
                  meses, dedicação a iniciativas estratégicas de contenção de
                  riscos e sustentação, com foco em escalabilidade, performance
                  e resiliência.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2018 — 2021
                </p>
                <h3 className="text-xl font-bold">
                  Software Engineer — Opala Studios
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Full Stack com foco em backend. Responsável pelo backend de
                  diversos projetos, incluindo o SuperPads — aplicativo com
                  mais de 50 milhões de downloads e tráfego global, onde
                  aprendi a lidar com cache, escalabilidade e performance.
                  Aprofundamento em Docker, Kubernetes, CI/CD, computação em
                  nuvem, serverless e monitoramento. Atuação direta com CTO e
                  tech lead em definições de arquitetura, prioridades e
                  melhorias técnicas. Consolidação de práticas de TDD
                  integradas a pipelines de CI/CD.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2016 — 2017
                </p>
                <h3 className="text-xl font-bold">
                  Mobile Engineer — PlugApps
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Responsável pelo desenvolvimento do aplicativo de mensagens
                  Zuk para Android, voltado para empresas — antes mesmo do
                  lançamento do WhatsApp Business. Aprofundei-me em
                  comunicação peer-to-peer com WebRTC e atuei como responsável
                  técnico por um produto inovador dentro de uma startup em fase
                  inicial.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2013 — 2015
                </p>
                <h3 className="text-xl font-bold">
                  Web Developer — .NET
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Atuei em diferentes empresas (Tray Corp, EBS Sistemas,
                  Pollysoft, BRQ) desenvolvendo aplicações web com HTML, CSS,
                  JavaScript e C# .NET. Participei de migrações de sistemas
                  legados, desenvolvimento de plataformas de logística e
                  ferramentas de e-commerce — experiências que consolidaram
                  minha base técnica e me expuseram a setores como bancário,
                  contábil e comércio eletrônico.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2011 — 2012
                </p>
                <h3 className="text-xl font-bold">
                  Suporte Técnico & Helpdesk
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Início da trajetória em tecnologia, atuando no Tribunal de
                  Justiça do Paraná com suporte ao sistema Projudi e na Wipro
                  com suporte técnico de infraestrutura — formatação,
                  manutenção de rede, VoIP e participação na implementação da
                  ISO 27001.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formação */}
      <section className="py-28 md:py-40 border-t border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Formação.
            </h2>
            <div className="space-y-16">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2023 — 2024
                </p>
                <h3 className="text-xl font-bold">
                  Pós-Graduação em Arquitetura de Software
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  FIAP
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2019 — 2022
                </p>
                <h3 className="text-xl font-bold">
                  Análise e Desenvolvimento de Sistemas
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Universidade Positivo
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2015
                </p>
                <h3 className="text-xl font-bold">
                  BEPiD — Brazil Educational Program for iOS Development
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Pontifícia Universidade Católica do Paraná
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  2007 — 2009
                </p>
                <h3 className="text-xl font-bold">
                  Técnico em Informática
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Faculdade de Tecnologia Opet
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section className="py-28 md:py-40 border-t border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Habilidades.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  Engenharia de IA
                </p>
                <ul className="space-y-3 text-lg text-foreground/60 leading-relaxed">
                  <li>LangChain / LangGraph</li>
                  <li>RAG</li>
                  <li>AI Agents</li>
                  <li>Engenharia de Contexto</li>
                  <li>Evals</li>
                  <li>Tools / MCPs / Skills</li>
                  <li>LLMs (OpenAI, Anthropic, Google)</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  Back-end & Infra
                </p>
                <ul className="space-y-3 text-lg text-foreground/60 leading-relaxed">
                  <li>Python / FastAPI</li>
                  <li>Node.js / TypeScript</li>
                  <li>PostgreSQL / MongoDB / Redis</li>
                  <li>RabbitMQ / Mensageria</li>
                  <li>Docker / Kubernetes</li>
                  <li>CI/CD / DevOps</li>
                  <li>Observabilidade (Prometheus, Grafana)</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  Front-end & Arquitetura
                </p>
                <ul className="space-y-3 text-lg text-foreground/60 leading-relaxed">
                  <li>React / Next.js</li>
                  <li>Arquitetura de Software</li>
                  <li>Design de APIs</li>
                  <li>Sistemas Distribuídos</li>
                  <li>TDD</li>
                  <li>Cloud Computing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-28 md:py-40 border-t border-foreground/10 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Vamos conversar.
            </h2>
            <p className="text-lg text-foreground/60 leading-relaxed">
              Interessado em colaborar ou saber mais? Entre em contato.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:felipe@pine.net.br"
                className="inline-block bg-primary text-white text-sm font-semibold uppercase tracking-widest px-8 py-4 hover:opacity-80 transition-opacity"
              >
                Enviar E-mail
              </a>
              <a
                href="https://wa.me/5541989015115"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-foreground/20 text-sm font-semibold uppercase tracking-widest px-8 py-4 hover:opacity-60 transition-opacity"
              >
                WhatsApp
              </a>
              <a
                href="https://linkedin.com/in/souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-foreground/20 text-sm font-semibold uppercase tracking-widest px-8 py-4 hover:opacity-60 transition-opacity"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-foreground/10 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4 text-sm text-foreground/40">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                href="mailto:felipe@pine.net.br"
                className="hover:text-foreground transition-colors"
              >
                felipe@pine.net.br
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://github.com/souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                GitHub
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://linkedin.com/in/souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://wa.me/5541989015115"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                WhatsApp
              </a>
              <span className="hidden sm:inline">|</span>
              <span>Felipe Antero — 2026</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
