"use client";

import { useState } from "react";

/* =========================
   TIPOS
========================= */
type AssistenciaForm = {
  nome: string;
  whatsapp: string;
  aparelho: string;
  aparelhoOutro: string;
  servico: string;
  servicoOutro: string;
  marca: string;
  modelo: string;
  modeloOutro: string;
  descricao: string;
};

const marcasCelular: Record<string, string[]> = {
  Samsung: ["Galaxy S", "Galaxy A", "Galaxy M", "Outro"],
  Apple: ["iPhone 8", "iPhone X", "iPhone 11", "iPhone 12", "iPhone 13", "Outro"],
  Motorola: ["Moto G", "Moto E", "Moto Edge", "Outro"],
  Xiaomi: ["Redmi", "Redmi Note", "Poco", "Outro"],
  Outra: ["Outro"],
};

export default function Assistencia() {
  const [form, setForm] = useState<AssistenciaForm>({
    nome: "",
    whatsapp: "",
    aparelho: "",
    aparelhoOutro: "",
    servico: "",
    servicoOutro: "",
    marca: "",
    modelo: "",
    modeloOutro: "",
    descricao: "",
  });

  function atualizar(campo: keyof AssistenciaForm, valor: string) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  function formularioValido() {
    if (!form.nome.trim()) return false;
    if (!form.aparelho) return false;
    if (form.aparelho === "Outro" && !form.aparelhoOutro.trim()) return false;
    if (!form.servico) return false;
    if (form.servico === "Outro" && !form.servicoOutro.trim()) return false;
    if (!form.descricao.trim()) return false;
    return true;
  }

  function enviarWhatsApp() {
    const aparelhoFinal =
      form.aparelho === "Outro" ? form.aparelhoOutro : form.aparelho;

    const servicoFinal =
      form.servico === "Outro" ? form.servicoOutro : form.servico;

    const marcaModelo =
      form.aparelho === "Celular" && form.marca
        ? `\nMarca/Modelo: ${form.marca} ${
            form.modelo === "Outro" ? form.modeloOutro : form.modelo
          }`
        : "";

    const mensagem = `
ASSISTÊNCIA TÉCNICA – LOJA DO GUI

Cliente: ${form.nome}
WhatsApp: ${form.whatsapp || "Não informado"}
Aparelho: ${aparelhoFinal}${marcaModelo}
Serviço: ${servicoFinal}

Descrição:
${form.descricao}
`;

    window.open(
      `https://wa.me/5511991550605?text=${encodeURIComponent(mensagem)}`,
      "_blank"
    );
  }

  return (
    <main className="min-h-screen px-6 py-12 bg-white text-black dark:bg-brand-black dark:text-white">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-title text-center mb-10 text-brand-red uppercase tracking-widest">
          Assistência Técnica
        </h1>

        <div className="space-y-4">
          {[
            {
              type: "text",
              placeholder: "Seu nome *",
              value: form.nome,
              onChange: (v: string) => atualizar("nome", v),
            },
            {
              type: "text",
              placeholder: "WhatsApp (opcional)",
              value: form.whatsapp,
              onChange: (v: string) => atualizar("whatsapp", v),
            },
          ].map((input, i) => (
            <input
              key={i}
              type={input.type}
              placeholder={input.placeholder}
              value={input.value}
              onChange={(e) => input.onChange(e.target.value)}
              className="
                w-full p-3 rounded
                bg-white text-black border border-black/20
                dark:bg-black dark:text-white dark:border-white/20
                focus:border-brand-red outline-none
              "
            />
          ))}

          {/* Aparelho */}
          <select
            className="
              w-full p-3 rounded
              bg-white text-black border border-black/20
              dark:bg-black dark:text-white dark:border-white/20
              focus:border-brand-red outline-none
            "
            value={form.aparelho}
            onChange={(e) => {
              atualizar("aparelho", e.target.value);
              atualizar("marca", "");
              atualizar("modelo", "");
            }}
          >
            <option value="">Selecione o aparelho *</option>
            {[
              "Celular",
              "PS2",
              "PS3",
              "PS4",
              "Xbox 360",
              "Xbox One",
              "PC / Notebook",
              "Outro",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          {/* Campos condicionais mantêm o MESMO PADRÃO VISUAL */}
          {(form.aparelho === "Outro" ||
            form.aparelho === "Celular") && (
            <input
              placeholder={
                form.aparelho === "Outro"
                  ? "Qual aparelho? *"
                  : "Modelo (opcional)"
              }
              className="
                w-full p-3 rounded
                bg-white text-black border border-black/20
                dark:bg-black dark:text-white dark:border-white/20
                focus:border-brand-red outline-none
              "
            />
          )}

          {/* Descrição */}
          <textarea
            rows={5}
            placeholder="Descreva o problema *"
            value={form.descricao}
            onChange={(e) => atualizar("descricao", e.target.value)}
            className="
              w-full p-3 rounded resize-none
              bg-white text-black border border-black/20
              dark:bg-black dark:text-white dark:border-white/20
              focus:border-brand-red outline-none
            "
          />

          <button
            disabled={!formularioValido()}
            onClick={enviarWhatsApp}
            className={`
              w-full py-4 rounded uppercase tracking-wider font-semibold transition
              ${
                formularioValido()
                  ? "bg-brand-red text-white hover:bg-red-700"
                  : "bg-gray-300 dark:bg-gray-700 cursor-not-allowed"
              }
            `}
          >
            Enviar para WhatsApp
          </button>
        </div>
      </div>
    </main>
  );
}
