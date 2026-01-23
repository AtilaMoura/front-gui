"use client";

import Image from "next/image";

const categorias = [
  {
    titulo: "Controles",
    descricao: "PS2, PS3, PS4 e Xbox",
    imagem: "/acessorios/controles.png",
    mensagem: "Olá Gui! Gostaria de ver os controles disponíveis.",
  },
  {
    titulo: "Cabos",
    descricao: "HDMI, AV, força e adaptadores",
    imagem: "/acessorios/cabos.png",
    mensagem: "Olá Gui! Pode me mostrar os cabos disponíveis?",
  },
  {
    titulo: "Memória / Cartão",
    descricao: "Memory Card, HD, Pendrive",
    imagem: "/acessorios/memoria.png",
    mensagem: "Olá Gui! Gostaria de ver memórias e cartões disponíveis.",
  },
  {
    titulo: "Fontes",
    descricao: "Fontes para consoles",
    imagem: "/acessorios/fontes.png",
    mensagem: "Olá Gui! Pode me mostrar as fontes disponíveis?",
  },
  {
    titulo: "Headsets",
    descricao: "Fones e headsets gamer",
    imagem: "/acessorios/headset.png",
    mensagem: "Olá Gui! Gostaria de ver os headsets disponíveis.",
  },
  {
    titulo: "Outros Acessórios",
    descricao: "Diversos",
    imagem: "/acessorios/outros.png",
    mensagem: "Olá Gui! Gostaria de ver outros acessórios disponíveis.",
  },
];

export default function Acessorios() {
  function abrirWhatsApp(mensagem: string) {
    window.open(
      `https://wa.me/5511991550605?text=${encodeURIComponent(mensagem)}`,
      "_blank"
    );
  }

  return (
    <main className="min-h-screen px-6 py-12 bg-white text-black dark:bg-brand-black dark:text-white">
      <div className="max-w-6xl mx-auto">
        {/* TÍTULO */}
        <div className="mb-12 text-center">
          <h1 className="font-title text-4xl uppercase tracking-[0.25em] text-brand-red">
            Acessórios
          </h1>

          <p className="mt-3 text-sm uppercase tracking-widest text-black/60 dark:text-brand-gray">
            Clique na categoria e fale direto no WhatsApp
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {categorias.map((cat) => (
            <div
              key={cat.titulo}
              onClick={() => abrirWhatsApp(cat.mensagem)}
              className="
                cursor-pointer rounded-2xl overflow-hidden border
                bg-white border-black/10
                dark:bg-black dark:border-white/10
                transition-all
                hover:border-brand-red
                hover:shadow-[0_0_30px_rgba(225,6,0,0.3)]
              "
            >
              {/* IMAGEM */}
              <div className="relative aspect-square w-full bg-white dark:bg-black">
                <Image
                  src={cat.imagem}
                  alt={cat.titulo}
                  fill
                  className="object-contain p-4"
                />
              </div>

              {/* TEXTO */}
              <div className="p-5">
                <h2 className="text-lg font-title uppercase text-brand-red mb-1">
                  {cat.titulo}
                </h2>

                <p className="text-sm text-black/70 dark:text-brand-gray">
                  {cat.descricao}
                </p>

                <div className="mt-4 text-xs uppercase tracking-widest text-black/60 dark:text-brand-gray">
                  Clique para solicitar
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
