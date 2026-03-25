import type { PostMeta } from "./types";

export const whyAiAgentsFail: PostMeta = {
  slug: "why-ai-agents-fail",
  title: {
    pt: "Por que agentes de IA falham (e o que aprendi construindo os meus)",
    en: "Why AI agents fail (and what I learned building mine)",
  },
  summary: {
    pt: "Lições práticas sobre o que separa um agente de IA funcional de um que só funciona na demo.",
    en: "Practical lessons on what separates a working AI agent from one that only works in the demo.",
  },
  date: "2025-03-20",
  tags: ["AI Agents", "LangGraph", "LangChain"],
  content: {
    pt: () => (
      <>
        <p>
          Nos últimos meses, construí agentes de IA para qualificação de leads,
          atendimento clínico e automação de operações. Alguns funcionaram de
          primeira. Outros falharam espetacularmente.
        </p>
        <p>
          O padrão que percebi é que a maioria das falhas não vem do modelo, e sim
          da arquitetura. Um agente que tenta fazer tudo em um único prompt vai
          quebrar. A solução é decompor o problema em grafos de estado bem
          definidos.
        </p>

        <h2>O problema do &quot;prompt monolítico&quot;</h2>
        <p>
          O primeiro instinto é colocar tudo em um system prompt gigante: regras
          de negócio, tom de voz, fluxo de decisão, tratamento de erros. Funciona
          no playground. Falha em produção.
        </p>
        <p>
          O motivo é simples: LLMs não são máquinas de estado. Quanto mais
          instruções concorrentes, mais o modelo &quot;esquece&quot; ou mistura
          contextos. A taxa de erro cresce exponencialmente com a complexidade do
          prompt.
        </p>

        <h2>Grafos de estado como solução</h2>
        <p>
          Com{" "}
          <a
            href="https://langchain-ai.github.io/langgraph/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LangGraph
          </a>
          , cada etapa do fluxo vira um nó com responsabilidade única. O agente de
          qualificação de leads que construí para o Deal Desk, por exemplo, tem
          nós separados para: identificar intenção, coletar dados, validar
          informações, atualizar CRM e escalar para humano.
        </p>
        <p>
          Cada nó tem seu próprio prompt, suas próprias ferramentas e suas
          próprias regras de transição. O resultado é previsível, testável e
          debugável.
        </p>

        <h2>Lições práticas</h2>
        <ul>
          <li>
            <strong>Memória é arquitetura, não feature.</strong> Redis para curto
            prazo, PostgreSQL para longo prazo. Sem isso, o agente perde contexto
            entre mensagens.
          </li>
          <li>
            <strong>Evals antes de deploy.</strong> Se você não consegue medir a
            qualidade das respostas automaticamente, não está pronto para
            produção.
          </li>
          <li>
            <strong>Fallback humano não é fracasso.</strong> O melhor agente é
            aquele que sabe quando não sabe.
          </li>
        </ul>
      </>
    ),
    en: () => (
      <>
        <p>
          Over the past few months, I&apos;ve built AI agents for lead
          qualification, clinical care, and operations automation. Some worked
          right away. Others failed spectacularly.
        </p>
        <p>
          The pattern I noticed is that most failures don&apos;t come from the
          model. They come from the architecture. An agent that tries to do
          everything in a single prompt will break. The solution is to decompose
          the problem into well-defined state graphs.
        </p>

        <h2>The &quot;monolithic prompt&quot; problem</h2>
        <p>
          The first instinct is to put everything in a giant system prompt:
          business rules, tone of voice, decision flow, error handling. It works
          in the playground. It fails in production.
        </p>
        <p>
          The reason is simple: LLMs are not state machines. The more concurrent
          instructions, the more the model &quot;forgets&quot; or mixes contexts.
          The error rate grows exponentially with prompt complexity.
        </p>

        <h2>State graphs as a solution</h2>
        <p>
          With{" "}
          <a
            href="https://langchain-ai.github.io/langgraph/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LangGraph
          </a>
          , each step in the flow becomes a node with a single responsibility.
          The lead qualification agent I built for Deal Desk, for example, has
          separate nodes for: identifying intent, collecting data, validating
          information, updating CRM, and escalating to a human.
        </p>
        <p>
          Each node has its own prompt, its own tools, and its own transition
          rules. The result is predictable, testable, and debuggable.
        </p>

        <h2>Practical lessons</h2>
        <ul>
          <li>
            <strong>Memory is architecture, not a feature.</strong> Redis for
            short-term, PostgreSQL for long-term. Without this, the agent loses
            context between messages.
          </li>
          <li>
            <strong>Evals before deploy.</strong> If you can&apos;t automatically
            measure response quality, you&apos;re not ready for production.
          </li>
          <li>
            <strong>Human fallback is not failure.</strong> The best agent is one
            that knows when it doesn&apos;t know.
          </li>
        </ul>
      </>
    ),
  },
};
