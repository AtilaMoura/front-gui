import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="bg-white text-black border-t border-black/10 dark:bg-brand-black dark:text-brand-gray dark:border-white/5">

      {/* Conteúdo principal */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Marca */}
        <div>
          <Image
            src="/imagem/logo02.png"
            alt="Logo Loja do Gui"
            width={120}
            height={40}
          />

          <p className="text-sm leading-relaxed text-black/70 dark:text-brand-gray mt-4">
            Cuidamos da sua tecnologia.<br />
            Resgatamos suas memórias.
          </p>
        </div>

        {/* Navegação */}
        <div>
          <h4 className="text-xs font-bold mb-4 uppercase tracking-widest text-black dark:text-white">
            Navegação
          </h4>

          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-brand-red transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/catalogo" className="hover:text-brand-red transition">
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/servicos" className="hover:text-brand-red transition">
                Assistência
              </Link>
            </li>
            <li>
              <Link href="/acessorios" className="hover:text-brand-red transition">
                Acessórios
              </Link>
            </li>
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h4 className="text-xs font-bold mb-4 uppercase tracking-widest text-black dark:text-white">
            Contato
          </h4>

          <p className="text-sm">WhatsApp</p>
          <p className="text-sm">Instagram</p>

          <p className="text-sm mt-2 opacity-70">
            Rua Exemplo, 123<br />
            Centro – São Paulo/SP
          </p>
        </div>

        {/* Valor da marca */}
        <div className="flex items-end md:items-start">
          <div className="italic text-sm text-black/70 dark:text-white/70 flex flex-col gap-3">
            <span>“Deus é Fiel”</span>

            <Image
              src="/imagem/logo-footer.png"
              alt="Logo Loja do Gui"
              width={250}
              height={40}
              className="max-w-[200px] sm:max-w-[250px] h-auto"
            />
          </div>
        </div>
      </div>

      {/* Linha final */}
      <div className="border-t border-black/10 dark:border-white/5 text-center py-6 text-[11px] text-black/60 dark:text-white/50">
        © {new Date().getFullYear()} Loja do Gui · Todos os direitos reservados
      </div>
    </footer>
  );
};
