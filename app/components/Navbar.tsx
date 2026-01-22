  "use client";

  import { useState } from "react";
  import Link from "next/link";
  import Image from "next/image";
  import { Menu, X } from "lucide-react";

  export const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
      <nav className="sticky top-0 z-50 bg-brand-black/95 backdrop-blur border-b border-brand-red/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/imagem/logo02.png"
              alt="Logo Loja do Gui"
              width={120}
              height={40}
              priority
            />
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-8 text-xs font-body uppercase tracking-widest text-white ">
            <NavItem href="/" label="Home" />
            <NavItem href="/jogos" label="Jogos" />
            <NavItem href="/assistencia" label="Assistência" />
            <NavItem href="/acessorios" label="Acessórios" />
          </div>

          {/* CTA Desktop */}
          <Link
            href="/contato"
            className="hidden md:inline-block bg-brand-red text-white px-5 py-2 rounded-sm font-title text-xs tracking-widest hover:bg-red-700 transition"
          >
            CONTATO
          </Link>

          {/* Botão Mobile */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
            aria-label="Abrir menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {open && (
          <div className="md:hidden bg-brand-black border-t border-white/10">
            <div className="flex flex-col px-6 py-4 space-y-4 text-sm uppercase tracking-widest text-white ">
              <MobileItem href="/" label="Home" close={() => setOpen(false)} />
              <MobileItem href="/jogos" label="Jogos" close={() => setOpen(false)} />
              <MobileItem href="/assistencia" label="Assistência" close={() => setOpen(false)} />
              <MobileItem href="/acessorios" label="Acessórios" close={() => setOpen(false)} />

              <Link
                href="/contato"
                onClick={() => setOpen(false)}
                className="mt-4 bg-brand-red text-center text-white py-3 rounded-sm font-title text-xs tracking-widest"
              >
                CONTATO
              </Link>
            </div>
          </div>
        )}
      </nav>
    );
  };

  const NavItem = ({ href, label }: { href: string; label: string }) => (
    <Link href={href} className="relative group">
      <span className="group-hover:text-brand-red transition hover:text-[14px]">
        {label}
      </span>
      <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-brand-red transition-all group-hover:w-full "></span>
    </Link>
  );

  const MobileItem = ({
    href,
    label,
    close,
  }: {
    href: string;
    label: string;
    close: () => void;
  }) => (
    <Link
      href={href}
      onClick={close}
      className="hover:text-brand-red transition"
    >
      {label}
    </Link>
  );
