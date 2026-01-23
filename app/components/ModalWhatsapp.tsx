"use client";

import { useState } from "react";
import { Jogo } from "../services/GameService";

type Props = {
  jogos: Jogo[];
  onClose: () => void;
  onRemove: (jogo: Jogo) => void;
};

export const ModalWhatsapp = ({ jogos, onClose, onRemove }: Props) => {
  const [nome, setNome] = useState("");

  function gerarMensagem() {
    const lista = jogos
      .map((j, i) => `${i + 1}. ${j.nome}`)
      .join("\n");

    return encodeURIComponent(
      `Olá! Meu nome é *${nome}*.\n\n` +
        `Selecionei *${jogos.length} jogo(s)* de PS2:\n\n` +
        `${lista}\n\nAguardo retorno.`
    );
  }

  return (
    <div
      className="
        fixed inset-0 z-50 flex items-center justify-center
        bg-black/60
      "
    >
      <div
        className="
          w-full max-w-md p-6 rounded-xl border
          bg-brand-white text-black border-black/10
          dark:bg-brand-black dark:text-white dark:border-brand-gray/30
        "
      >
        <h2 className="text-xl font-title mb-4">
          Enviar no WhatsApp
        </h2>

        {/* NOME */}
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          className="
            w-full mb-4 px-3 py-2 rounded outline-none
            bg-white border border-black/20 text-black
            focus:border-brand-red
            dark:bg-black dark:border-brand-gray/30 dark:text-white
          "
        />

        {/* LISTA DE JOGOS */}
        <ul className="space-y-2 max-h-48 overflow-auto mb-4 text-sm">
          {jogos.map((jogo) => (
            <li
              key={jogo.id}
              className="flex justify-between items-center"
            >
              <span>{jogo.nome}</span>
              <button
                onClick={() => onRemove(jogo)}
                className="text-brand-red text-xs hover:underline"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>

        {/* AÇÕES */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="
              flex-1 py-2 rounded border transition
              border-black/20 hover:bg-black/10
              dark:border-brand-gray/30 dark:hover:bg-white/10
            "
          >
            Cancelar
          </button>

          {nome.trim() && (
            <a
              href={`https://wa.me/5511991550605?text=${gerarMensagem()}`}
              target="_blank"
              className="
                flex-1 py-2 rounded text-center font-bold
                bg-green-600 text-white
                hover:bg-green-700 transition
              "
            >
              Enviar
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
