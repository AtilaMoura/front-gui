"use client";

import { useEffect, useState } from "react";
import { GameService, Jogo } from "../services/GameService";
import { CatalogoJogo } from "../components/CatalogoJogos";
import { ModalWhatsapp } from "../components/ModalWhatsapp";

export default function Jogos() {
  const [listaJogos, setListaJogos] = useState<Jogo[]>([]);
  const [selecionados, setSelecionados] = useState<Jogo[]>([]);
  const [loading, setLoading] = useState(true);
  const [abrirModal, setAbrirModal] = useState(false);

  useEffect(() => {
    GameService.getGames().then((data) => {
      setListaJogos(data);
      setLoading(false);
    });
  }, []);

  function toggleJogo(jogo: Jogo) {
    setSelecionados((prev) =>
      prev.some((j) => j.id === jogo.id)
        ? prev.filter((j) => j.id !== jogo.id)
        : [...prev, jogo]
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-white font-bold">
        Carregando catálogo do Gui...
      </div>
    );
  }

  return (
    <>
      {/* CONTADOR FIXO */}
      {selecionados.length > 0 && (
        <div className="fixed top-59 right-6 z-40 bg-brand-red px-4 py-2 rounded-full font-bold text-sm">
          {selecionados.length} jogo(s) selecionado(s)
        </div>
      )}

      {/* BOTÃO WHATSAPP */}
      {selecionados.length > 0 && (
        <button
          onClick={() => setAbrirModal(true)}
          className="
            fixed bottom-6 right-6 z-40
            bg-green-500 text-white font-bold
            px-6 py-3 rounded-full
            shadow-lg hover:scale-105 transition
          "
        >
          Enviar no WhatsApp
        </button>
      )}

      <CatalogoJogo
        listaJogos={listaJogos}
        selecionados={selecionados}
        onToggle={toggleJogo}
      />

      {abrirModal && (
        <ModalWhatsapp
          jogos={selecionados}
          onClose={() => setAbrirModal(false)}
          onRemove={toggleJogo}
        />
      )}
    </>
  );
}
