"use client";

import Link from "next/link";

export default function Home() {
  function abrirWhatsApp() {
    const mensagem = `Olá Gui! Gostaria de falar com a Loja do Gui.`;
    const url = `https://wa.me/5511991550605?text=${encodeURIComponent(
      mensagem
    )}`;
    window.open(url, "_blank");
  }

  return (
    <main
      className="
        bg-brand-white text-black
        dark:bg-brand-black dark:text-white
      "
    >
      {/* ================= HERO ================= */}
      <section className="relative py-24 px-6 text-center">
        <h1 className="font-title text-5xl md:text-6xl uppercase tracking-[0.3em]">
          Loja do Gui
        </h1>

        <p className="mt-6 text-brand-gray uppercase tracking-widest text-sm">
          Tudo para videogames e nostalgia gamer
        </p>

        <p className="mt-6 max-w-2xl mx-auto text-sm text-brand-gray leading-relaxed">
          Jogos clássicos, acessórios e assistência técnica especializada para quem
          vive o universo gamer — do retrô ao moderno.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/jogos"
            className="
              px-8 py-4 bg-brand-red text-white
              uppercase tracking-widest font-semibold
              rounded hover:bg-red-700 transition
            "
          >
            Ver Catálogo de Jogos
          </Link>

          <button
            onClick={abrirWhatsApp}
            className="
              px-8 py-4 uppercase tracking-widest rounded transition
              border border-black/30 hover:border-brand-red
              dark:border-brand-gray/40
            "
          >
            Falar no WhatsApp
          </button>
        </div>
      </section>

      {/* ================= CATÁLOGO ================= */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="font-title text-3xl uppercase tracking-[0.25em] text-center">
          Catálogo de Jogos
        </h2>

        <p className="mt-6 text-center text-brand-gray text-sm max-w-3xl mx-auto">
          Um acervo completo de jogos clássicos, cuidadosamente organizado para facilitar
          sua escolha. Selecione seus jogos, monte sua lista e envie direto pelo WhatsApp.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            "Capas organizadas e padronizadas",
            "Lista personalizada por cliente",
            "Processo rápido e sem complicação",
          ].map((item) => (
            <div
              key={item}
              className="
                border rounded-xl p-6 transition
                border-black/20 hover:border-brand-red
                dark:border-brand-gray/20
              "
            >
              <p className="text-sm uppercase tracking-widest text-brand-gray">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/jogos"
            className="
              inline-block px-10 py-4 bg-brand-red text-white
              uppercase tracking-widest font-semibold
              rounded hover:bg-red-700 transition
            "
          >
            Montar minha lista de jogos
          </Link>
        </div>
      </section>

      {/* ================= QUEM SOMOS ================= */}
      <section className="py-20 px-6 bg-gray-100 dark:bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-title text-3xl uppercase tracking-[0.25em]">
            Quem Somos
          </h2>

          <p className="mt-8 text-brand-gray text-sm leading-relaxed">
            A <span className="font-semibold text-black dark:text-white">Loja do Gui</span>{" "}
            trabalha com videogames, jogos e assistência técnica especializada em celulares
            e consoles há mais de <strong>7 anos no mercado</strong>.
          </p>

          <p className="mt-4 text-brand-gray text-sm leading-relaxed">
            Nossa trajetória é construída com transparência, compromisso e excelência no
            atendimento.
          </p>

          <p className="mt-4 text-brand-gray text-sm leading-relaxed">
            Atendemos todos os públicos, do gamer experiente à nostalgia retrô.
          </p>
        </div>
      </section>

      {/* ================= PROPÓSITO ================= */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h2 className="font-title text-3xl uppercase tracking-[0.25em]">
          Nosso Propósito
        </h2>

        <p className="mt-8 text-brand-gray text-sm leading-relaxed">
          Ser referência em atendimento, reconhecimento e fidedignidade, facilitando a
          escolha dos clientes.
        </p>
      </section>

      {/* ================= PERFIL ================= */}
      <section className="py-20 px-6 bg-gray-100 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-title text-3xl uppercase tracking-[0.25em] text-center">
            Nosso Estilo
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              "Gamer moderno e retrô",
              "Especialistas em OPL e clássicos",
              "Assistência técnica completa",
              "Empresa familiar",
            ].map((item) => (
              <div
                key={item}
                className="
                  border rounded-xl p-6 transition
                  border-black/20 hover:border-brand-red
                  dark:border-brand-gray/20
                "
              >
                <p className="uppercase tracking-widest text-sm text-brand-gray">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-brand-gray text-sm">
            Somos família: próximos, acessíveis e sempre prontos para ajudar.
          </p>
        </div>
      </section>

      {/* ================= SERVIÇOS ================= */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="font-title text-3xl uppercase tracking-[0.25em] text-center">
          O que fazemos
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              titulo: "Catálogo de Jogos",
              texto: "Organização completa com capas e seleção personalizada.",
            },
            {
              titulo: "Assistência Técnica",
              texto: "Celulares e videogames com diagnóstico confiável.",
            },
            {
              titulo: "Acessórios",
              texto: "Controles, cabos, fontes, headsets e muito mais.",
            },
          ].map((servico) => (
            <div
              key={servico.titulo}
              className="
                border rounded-xl p-6 transition
                border-black/20 hover:border-brand-red
                dark:border-brand-gray/20
              "
            >
              <h3 className="text-brand-red font-title uppercase mb-2">
                {servico.titulo}
              </h3>
              <p className="text-brand-gray text-sm">{servico.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="py-24 px-6 text-center bg-gray-100 dark:bg-black">
        <h2 className="font-title text-4xl uppercase tracking-[0.25em]">
          Pronto para começar?
        </h2>

        <p className="mt-6 text-brand-gray text-sm">
          Fale direto conosco e tenha um atendimento rápido e eficiente.
        </p>

        <button
          onClick={abrirWhatsApp}
          className="
            mt-10 px-12 py-5 bg-brand-red text-white
            uppercase tracking-widest font-semibold
            rounded hover:bg-red-700 transition
          "
        >
          Falar com a Loja do Gui
        </button>
      </section>
    </main>
  );
}
