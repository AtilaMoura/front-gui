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
      .map((j, i) => ` ${i + 1}. ${j.nome}`)
      .join("\n");

    return encodeURIComponent(
      `Olá! Meu nome é *${nome}*.\n\n` +
        `Selecionei *${jogos.length} jogo(s)* de PS2:\n\n` +
        `*${lista}*\n\nAguardo retorno.`
    );
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
      <div className="bg-brand-black border border-brand-gray/30 rounded-xl w-full max-w-md p-6 text-white">
        <h2 className="text-xl font-title mb-4">Enviar no WhatsApp</h2>

        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          className="w-full mb-4 px-3 py-2 bg-black border border-brand-gray/30 rounded focus:border-brand-red outline-none"
        />

        <ul className="space-y-2 max-h-48 overflow-auto mb-4">
          {jogos.map((jogo) => (
            <li
              key={jogo.id}
              className="flex justify-between items-center text-sm"
            >
              {jogo.nome}
              <button
                onClick={() => onRemove(jogo)}
                className="text-brand-red text-xs"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border border-brand-gray/30 py-2 rounded"
          >
            Cancelar
          </button>

          {nome.trim() && (
            <a
              href={`https://wa.me/5511991550605?text=${gerarMensagem()}`}
              target="_blank"
              className="flex-1 bg-green-500 text-center font-bold py-2 rounded"
            >
              Enviar
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
