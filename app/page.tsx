import ContactForm from "./components/ContactForm";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Linha de fluxo — elemento de assinatura */}
      <svg
        className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-40"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          d="M -100 200 C 300 100, 500 400, 900 250 S 1400 350, 1600 150"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          fill="none"
        />
        <defs>
          <linearGradient id="flowGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0" />
            <stop offset="50%" stopColor="#7C5CFC" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">
          Flowly
        </span>
        <a
          href="#contato"
          className="rounded-full border border-[#7C5CFC]/40 px-5 py-2 text-sm text-[#C9B8FF] transition hover:border-[#7C5CFC] hover:bg-[#7C5CFC]/10"
        >
          Falar com vendas
        </a>
      </nav>

      <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-start px-6 pb-32 pt-20 md:pt-32">
        <span className="mb-6 rounded-full bg-[#7C5CFC]/10 px-4 py-1.5 text-sm text-[#C9B8FF]">
          Times remotos, um só ritmo
        </span>

        <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          O trabalho do seu time,{" "}
          <span className="bg-gradient-to-r from-[#7C5CFC] to-[#FFB84D] bg-clip-text text-transparent">
            em fluxo.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-[#9C93B8]">
          Flowly conecta tarefas, prazos e conversas num único lugar — sem
          reuniões desnecessárias, sem planilhas perdidas.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contato"
            className="rounded-full bg-[#FFB84D] px-8 py-3.5 text-center font-medium text-[#14101F] transition hover:bg-[#FFB84D]/90"
          >
            Começar gratuitamente
          </a>
          <a
            href="#como-funciona"
            className="rounded-full border border-white/15 px-8 py-3.5 text-center font-medium text-[#F3F0FF] transition hover:border-white/30"
          >
            Ver como funciona
          </a>
        </div>
      </section>
      <section
        id="como-funciona"
        className="relative z-10 mx-auto max-w-6xl px-6 py-24"
      >
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
          Tudo que seu time precisa, sem ruído.
        </h2>
        <p className="mt-3 max-w-xl text-[#9C93B8]">
          Três pilares que mantêm o trabalho fluindo — sem app a mais pra
          checar.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition hover:border-[#7C5CFC]/40">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#7C5CFC]/10 text-[#C9B8FF]">
              ⌘
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Tarefas em um lugar
            </h3>
            <p className="mt-2 text-sm text-[#9C93B8]">
              Chega de decidir entre planilha, chat e quadro. Tudo que precisa
              ser feito vive num só fluxo visual.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition hover:border-[#7C5CFC]/40">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#7C5CFC]/10 text-[#C9B8FF]">
              ◎
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Prazos que se ajustam
            </h3>
            <p className="mt-2 text-sm text-[#9C93B8]">
              Quando uma tarefa atrasa, o Flowly recalcula o impacto nas
              próximas — sem precisar reorganizar tudo na mão.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition hover:border-[#7C5CFC]/40">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#7C5CFC]/10 text-[#C9B8FF]">
              ⇢
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Contexto sem reunião
            </h3>
            <p className="mt-2 text-sm text-[#9C93B8]">
              Comentários ficam anexados à tarefa certa. Quem chega depois
              entende o histórico sem perguntar no chat.
            </p>
          </div>
        </div>
      </section>
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
          Times que já fluem melhor.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <p className="text-[#F3F0FF]">
              "Reduzimos as reuniões de status em quase 70%. O time só olha o
              Flowly e já sabe onde as coisas estão."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#7C5CFC] to-[#FFB84D]" />
              <div>
                <p className="text-sm font-medium">Marina Costa</p>
                <p className="text-xs text-[#9C93B8]">
                  Head de Operações, Nortex
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <p className="text-[#F3F0FF]">
              "Migramos de três ferramentas diferentes pra só uma. O onboarding
              do time novo caiu de uma semana pra um dia."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#7C5CFC] to-[#FFB84D]" />
              <div>
                <p className="text-sm font-medium">Rafael Nunes</p>
                <p className="text-xs text-[#9C93B8]">CTO, Praia Digital</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <p className="text-[#F3F0FF]">
              "O jeito que os prazos se recalculam sozinhos evitou pelo menos
              duas entregas atrasadas só esse mês."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#7C5CFC] to-[#FFB84D]" />
              <div>
                <p className="text-sm font-medium">Juliana Prado</p>
                <p className="text-xs text-[#9C93B8]">PM, Estúdio Verve</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
          Um plano pro tamanho do seu time.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Starter
            </h3>
            <p className="mt-4 text-3xl font-semibold">Grátis</p>
            <p className="mt-1 text-sm text-[#9C93B8]">Até 5 pessoas</p>
            <ul className="mt-6 space-y-3 text-sm text-[#9C93B8]">
              <li>Tarefas ilimitadas</li>
              <li>1 fluxo de trabalho</li>
              <li>Histórico de 30 dias</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#7C5CFC] bg-[#7C5CFC]/[0.06] p-8">
            <span className="rounded-full bg-[#7C5CFC]/20 px-3 py-1 text-xs text-[#C9B8FF]">
              Mais popular
            </span>
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold">
              Team
            </h3>
            <p className="mt-4 text-3xl font-semibold">
              R$ 39
              <span className="text-base font-normal text-[#9C93B8]">
                /pessoa/mês
              </span>
            </p>
            <p className="mt-1 text-sm text-[#9C93B8]">
              Times de qualquer tamanho
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#9C93B8]">
              <li>Fluxos ilimitados</li>
              <li>Histórico completo</li>
              <li>Prazos com recálculo automático</li>
              <li>Suporte prioritário</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Enterprise
            </h3>
            <p className="mt-4 text-3xl font-semibold">Sob consulta</p>
            <p className="mt-1 text-sm text-[#9C93B8]">
              Para operações grandes
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#9C93B8]">
              <li>SSO e permissões avançadas</li>
              <li>Onboarding dedicado</li>
              <li>SLA garantido</li>
            </ul>
          </div>
        </div>
      </section>
      <section
        id="contato"
        className="relative z-10 mx-auto max-w-2xl px-6 py-24"
      >
        <h2 className="text-center font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
          Vamos colocar seu time em fluxo?
        </h2>
        <p className="mt-3 text-center text-[#9C93B8]">
          Preenche o formulário e a gente te mostra o Flowly funcionando.
        </p>

        <div className="mt-10">
          <ContactForm />
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-sm text-[#9C93B8]">
        © 2026 Flowly. Projeto de portfólio desenvolvido por Tiago Machado.
      </footer>
    </main>
  );
}
