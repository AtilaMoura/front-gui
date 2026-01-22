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

/* =========================
   MARCAS E MODELOS (CELULAR)
========================= */
const marcasCelular: Record<string, string[]> = {
  Samsung: ["Galaxy S", "Galaxy A", "Galaxy M", "Outro"],
  Apple: ["iPhone 8", "iPhone X", "iPhone 11", "iPhone 12", "iPhone 13", "Outro"],
  Motorola: ["Moto G", "Moto E", "Moto Edge", "Outro"],
  Xiaomi: ["Redmi", "Redmi Note", "Poco", "Outro"],
  Outra: ["Outro"],
};

export default function Assistencia() {
  /* =========================
     STATE
  ========================= */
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

  /* =========================
     HELPERS
  ========================= */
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

    const url = `https://wa.me/5511991550605?text=${encodeURIComponent(
      mensagem
    )}`;

    window.open(url, "_blank");
  }

  /* =========================
     RENDER
  ========================= */
  return (
    <main className="min-h-screen bg-brand-black p-6 text-white max-w-2xl mx-auto">
      <h1 className="text-3xl font-title text-center mb-10 text-brand-red uppercase tracking-widest">
        Assistência Técnica
      </h1>

      <div className="space-y-4">
        {/* Nome */}
        <input
          type="text"
          placeholder="Seu nome *"
          className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
          value={form.nome}
          onChange={(e) => atualizar("nome", e.target.value)}
        />

        {/* WhatsApp */}
        <input
          type="text"
          placeholder="WhatsApp (opcional)"
          className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
          value={form.whatsapp}
          onChange={(e) => atualizar("whatsapp", e.target.value)}
        />

        {/* Aparelho */}
        <select
          className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
          value={form.aparelho}
          onChange={(e) => {
            atualizar("aparelho", e.target.value);
            atualizar("marca", "");
            atualizar("modelo", "");
            atualizar("modeloOutro", "");
          }}
        >
          <option value="">Selecione o aparelho *</option>
          <option>Celular</option>
          <option>PS2</option>
          <option>PS3</option>
          <option>PS4</option>
          <option>Xbox 360</option>
          <option>Xbox One</option>
          <option>PC / Notebook</option>
          <option>Outro</option>
        </select>

        {form.aparelho === "Outro" && (
          <input
            type="text"
            placeholder="Qual aparelho? *"
            className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
            value={form.aparelhoOutro}
            onChange={(e) => atualizar("aparelhoOutro", e.target.value)}
          />
        )}

        {/* Marca (Celular) */}
        {form.aparelho === "Celular" && (
          <select
            className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
            value={form.marca}
            onChange={(e) => {
              atualizar("marca", e.target.value);
              atualizar("modelo", "");
              atualizar("modeloOutro", "");
            }}
          >
            <option value="">Selecione a marca (opcional)</option>
            {Object.keys(marcasCelular).map((marca) => (
              <option key={marca}>{marca}</option>
            ))}
          </select>
        )}

        {/* Modelo (Celular) */}
        {form.aparelho === "Celular" && form.marca && (
          <select
            className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
            value={form.modelo}
            onChange={(e) => atualizar("modelo", e.target.value)}
          >
            <option value="">Selecione o modelo (opcional)</option>
            {marcasCelular[form.marca].map((modelo) => (
              <option key={modelo}>{modelo}</option>
            ))}
          </select>
        )}

        {/* Modelo Outro */}
        {form.modelo === "Outro" && (
          <input
            type="text"
            placeholder="Informe o modelo"
            className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
            value={form.modeloOutro}
            onChange={(e) => atualizar("modeloOutro", e.target.value)}
          />
        )}

        {/* Serviço */}
        <select
          className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
          value={form.servico}
          onChange={(e) => atualizar("servico", e.target.value)}
        >
          <option value="">Selecione o serviço *</option>

          <option>Não liga</option>
          <option>Não lê jogos</option>
          <option>Travando / Lentidão</option>
          <option>Limpeza / Manutenção</option>
          <option>Desbloqueio</option>

          <option>Troca de tela (Celular)</option>
          <option>Troca de bateria (Celular)</option>
          <option>Conector de carga (Celular)</option>
          <option>Não carrega (Celular)</option>
          <option>Celular não liga</option>
          <option>Celular molhou</option>

          <option>Outro</option>
        </select>

        {form.servico === "Outro" && (
          <input
            type="text"
            placeholder="Qual serviço? *"
            className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none"
            value={form.servicoOutro}
            onChange={(e) => atualizar("servicoOutro", e.target.value)}
          />
        )}

        {/* Descrição */}
        <textarea
          placeholder="Descreva o problema *"
          rows={5}
          className="w-full p-3 rounded bg-black border border-brand-gray/30 focus:border-brand-red outline-none resize-none"
          value={form.descricao}
          onChange={(e) => atualizar("descricao", e.target.value)}
        />

        {/* Botão */}
        <button
          disabled={!formularioValido()}
          onClick={enviarWhatsApp}
          className={`w-full py-4 rounded font-semibold uppercase tracking-wider transition
            ${
              formularioValido()
                ? "bg-brand-red hover:bg-red-700"
                : "bg-gray-700 cursor-not-allowed"
            }`}
        >
          Enviar para WhatsApp
        </button>
      </div>
    </main>
  );
}
