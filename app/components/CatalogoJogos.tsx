import { Jogo } from "../services/GameService";

type CatalogoJogoProps = {
  listaJogos: Jogo[];
  selecionados: Jogo[];
  onToggle: (jogo: Jogo) => void;
};

export const CatalogoJogo = ({
  listaJogos,
  selecionados,
  onToggle,
}: CatalogoJogoProps) => {
  return (
    <main
      className="
        min-h-screen p-6
        bg-brand-white text-black
        dark:bg-brand-black dark:text-white
      "
    >
      {/* TÍTULO */}
      <div className="mb-12 text-center">
        <h1
          className="
            font-title text-4xl md:text-5xl uppercase
            tracking-[0.25em]
            relative inline-block px-6
          "
        >
          <span className="relative z-10">Catálogo PS2</span>

          <span
            className="
              absolute left-0 bottom-2 w-full h-[6px]
              bg-brand-red opacity-80 -z-0
            "
          />
        </h1>

        <p
          className="
            mt-4 text-sm uppercase tracking-widest
            text-brand-gray
          "
        >
          Clássicos que marcaram gerações
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {listaJogos.map((jogo) => {
          const ativo = selecionados.some((j) => j.id === jogo.id);

          return (
            <button
              key={jogo.id}
              onClick={() => onToggle(jogo)}
              className={`
                group text-left rounded-xl p-2 transition-all border
                cursor-pointer
                ${
                  ativo
                    ? "border-brand-red shadow-[0_0_20px_rgba(225,6,0,0.4)]"
                    : `
                      border-black/10 hover:border-brand-red
                      dark:border-brand-gray/20
                    `
                }
              `}
            >
              <div
                className="
                  relative aspect-[3/4] w-full overflow-hidden
                  rounded-lg
                  bg-black dark:bg-black
                "
              >
                <img
                  src={jogo.imagem}
                  alt={jogo.nome}
                  className="
                    h-full w-full object-cover
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              <p
                className={`
                  mt-2 text-[11px] font-semibold uppercase truncate
                  ${
                    ativo
                      ? "text-black dark:text-white"
                      : "text-brand-gray"
                  }
                `}
              >
                {jogo.nome}
              </p>
            </button>
          );
        })}
      </div>
    </main>
  );
};
