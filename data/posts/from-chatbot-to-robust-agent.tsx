import type { PostMeta } from "./types";

export const fromChatbotToRobustAgent: PostMeta = {
  slug: "from-chatbot-to-robust-agent",
  title: {
    pt: "Como Transformei um Chatbot Instável em um Agente Robusto de IA",
    en: "How I Turned an Unstable Chatbot into a Robust AI Agent",
  },
  summary: {
    pt: "Como passei de protótipo no-code a um sistema robusto de agentes de IA, aprendendo a controlar autonomia, previsibilidade e experiência do usuário.",
    en: "How I went from a no-code prototype to a robust AI agent system, learning to control autonomy, predictability, and user experience.",
  },
  date: "2025-10-09",
  tags: ["AI Agents", "LangChain", "No-Code", "Healthcare"],
  content: {
    pt: () => (
      <>
        <p>
          No começo, parecia simples: uma startup de saúde queria automatizar o
          atendimento dos pacientes usando um chatbot. Minha primeira abordagem
          foi testar o que existia de forma rápida: N8N, uma ferramenta no-code,
          perfeita para protótipos. Em poucos dias, eu já tinha um fluxo
          funcional. Pacientes podiam confirmar consultas, reagendar ou interagir
          sobre outras demandas básicas.
        </p>
        <p>
          Mas rapidamente percebi que algo não estava certo. O chatbot, em
          produção, não se comportava como esperado. Às vezes confirmava uma
          consulta, às vezes não. Ajustar prompts não resolvia. O sistema era
          imprevisível. E ali entendi uma lição crucial: desenvolver agentes de
          IA não é só montar prompts, é engenharia de AI.
        </p>
        <p>
          Outro ponto que me chamou atenção foi o perfil do usuário. Um paciente
          não sabe que está falando com um agente. Ele espera respostas claras,
          precisas e consistentes. Diferente de um usuário que está consciente de
          interagir com um agente de IA, onde se aceita certa autonomia e
          experimentação. Para o paciente, a previsibilidade era mais importante
          que a autonomia.
        </p>

        <h2>A migração para o LangChain</h2>
        <p>
          Foi aí que decidi migrar para o LangChain, estudando profundamente como
          criar agentes estruturados. A grande mudança foi a arquitetura:
        </p>
        <ul>
          <li>
            Em vez de um prompt único tentando resolver tudo, criei múltiplos
            prompts dentro de um workflow.
          </li>
          <li>
            O primeiro prompt identifica a intenção do paciente: confirmar
            consulta, reagendar, tratar do NPS, etc.
          </li>
          <li>
            Cada passo subsequente é responsável por uma tarefa específica,
            usando saídas estruturadas da LLM quando necessário.
          </li>
        </ul>
        <p>
          Isso me permitiu delegar tarefas à IA com controle total, equilibrando
          autonomia e previsibilidade. Diferente de workflows simples, onde você
          espera que o sistema execute comandos de forma previsível, o agente
          agora tem inteligência, mas não liberdade excessiva. Ele faz o que
          precisa fazer, sem confundir ou frustrar o paciente.
        </p>

        <h2>O resultado</h2>
        <p>
          Um agente confiável, robusto e pronto para produção, com muito mais
          precisão e consistência. E mais importante: essa experiência me ensinou
          que dominar agentes de IA vai muito além de ferramentas populares. É
          sobre entender usuários, arquitetura e limites da autonomia.
        </p>
        <p>
          No fim, construir um agente que funcione de verdade é menos sobre
          tecnologia &quot;fashion&quot; e mais sobre engenharia cuidadosa,
          testes contínuos e foco no usuário. É essa a diferença entre um
          protótipo que impressiona e um sistema que entrega resultados reais.
        </p>
      </>
    ),
    en: () => (
      <>
        <p>
          At first, it seemed simple: a health startup wanted to automate
          patient care using a chatbot. My first approach was to quickly test
          what was available: N8N, a no-code tool, perfect for prototypes. In a
          few days, I already had a working flow. Patients could confirm
          appointments, reschedule, or interact about other basic needs.
        </p>
        <p>
          But I quickly realized something wasn&apos;t right. The chatbot, in
          production, didn&apos;t behave as expected. Sometimes it confirmed an
          appointment, sometimes it didn&apos;t. Adjusting prompts didn&apos;t
          help. The system was unpredictable. And that&apos;s when I learned a
          crucial lesson: building AI agents isn&apos;t just about writing
          prompts, it&apos;s AI engineering.
        </p>
        <p>
          Another thing that caught my attention was the user profile. A patient
          doesn&apos;t know they&apos;re talking to an agent. They expect clear,
          precise, and consistent responses. Unlike a user who is aware
          they&apos;re interacting with an AI agent, where some autonomy and
          experimentation is accepted. For the patient, predictability was more
          important than autonomy.
        </p>

        <h2>The migration to LangChain</h2>
        <p>
          That&apos;s when I decided to migrate to LangChain, deeply studying
          how to create structured agents. The big change was the architecture:
        </p>
        <ul>
          <li>
            Instead of a single prompt trying to solve everything, I created
            multiple prompts within a workflow.
          </li>
          <li>
            The first prompt identifies the patient&apos;s intent: confirm
            appointment, reschedule, handle NPS, etc.
          </li>
          <li>
            Each subsequent step is responsible for a specific task, using
            structured LLM outputs when needed.
          </li>
        </ul>
        <p>
          This allowed me to delegate tasks to AI with full control, balancing
          autonomy and predictability. Unlike simple workflows, where you expect
          the system to execute commands predictably, the agent now has
          intelligence but not excessive freedom. It does what it needs to do
          without confusing or frustrating the patient.
        </p>

        <h2>The result</h2>
        <p>
          A reliable, robust agent ready for production, with much more
          precision and consistency. And more importantly: this experience taught
          me that mastering AI agents goes far beyond popular tools. It&apos;s
          about understanding users, architecture, and the limits of autonomy.
        </p>
        <p>
          In the end, building an agent that truly works is less about
          &quot;trendy&quot; technology and more about careful engineering,
          continuous testing, and user focus. That&apos;s the difference between
          a prototype that impresses and a system that delivers real results.
        </p>
      </>
    ),
  },
};
