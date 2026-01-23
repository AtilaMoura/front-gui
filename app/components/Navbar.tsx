"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/app/providers/ThemeProvider";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      className="
        sticky top-0 z-50 backdrop-blur
        bg-brand-white/95 text-black border-b border-black/10
        dark:bg-brand-black/95 dark:text-white dark:border-brand-red/20
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/imagem/logo02.png"
            alt="Logo Loja do Gui"
            width={120}
            height={40}
            priority
          />
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-8 text-xs font-body uppercase tracking-widest">
          <NavItem href="/" label="Home" />
          <NavItem href="/jogos" label="Jogos" />
          <NavItem href="/assistencia" label="Assistência" />
          <NavItem href="/acessorios" label="Acessórios" />
        </div>

        {/* AÇÕES DESKTOP */}
        <div className="hidden md:flex items-center gap-4">
          {/* TOGGLE TEMA */}
          <button
            onClick={toggleTheme}
            aria-label="Alternar tema"
            className="
              w-9 h-9 flex items-center justify-center
              rounded-sm border
              border-black/20 hover:bg-black/10
              dark:border-white/20 dark:hover:bg-white/10
              transition
            "
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* CTA */}
          <Link
            href="/contato"
            className="
              bg-brand-red text-white
              px-5 py-2 rounded-sm
              font-title text-xs tracking-widest
              hover:bg-red-700 transition
            "
          >
            CONTATO
          </Link>
        </div>

        {/* BOTÃO MOBILE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Abrir menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MENU MOBILE */}
      {open && (
        <div
          className="
            md:hidden border-t
            bg-brand-white text-black border-black/10
            dark:bg-brand-black dark:text-white dark:border-white/10
          "
        >
          <div className="flex flex-col px-6 py-4 space-y-4 text-sm uppercase tracking-widest">
            <MobileItem href="/" label="Home" close={() => setOpen(false)} />
            <MobileItem href="/jogos" label="Jogos" close={() => setOpen(false)} />
            <MobileItem href="/assistencia" label="Assistência" close={() => setOpen(false)} />
            <MobileItem href="/acessorios" label="Acessórios" close={() => setOpen(false)} />

            {/* TOGGLE TEMA MOBILE */}
            <button
              onClick={toggleTheme}
              className="
                mt-2 flex items-center gap-2
                px-4 py-2 rounded border
                border-black/20 hover:bg-black/10
                dark:border-white/20 dark:hover:bg-white/10
              "
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {theme === "dark" ? "Tema Claro" : "Tema Escuro"}
            </button>

            <Link
              href="/contato"
              onClick={() => setOpen(false)}
              className="
                mt-4 bg-brand-red text-center text-white
                py-3 rounded-sm font-title text-xs tracking-widest
              "
            >
              CONTATO
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

/* ================= COMPONENTES AUXILIARES ================= */

const NavItem = ({ href, label }: { href: string; label: string }) => (
  <Link href={href} className="relative group">
    <span className="group-hover:text-brand-red transition hover:text-[14px]">
      {label}
    </span>
    <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-brand-red transition-all group-hover:w-full"></span>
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
