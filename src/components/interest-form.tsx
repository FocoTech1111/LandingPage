"use client";

import { useState, type FormEvent } from "react";

const inputClass = "mt-1.5 w-full rounded-lg border border-[#a4b6aa] bg-white px-3.5 py-2.5";

export function InterestForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const formData = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");

    try {
      const response = await fetch("/api/interesse", { method: "POST", body: formData });

      if (!response.ok) {
        const result = await response.json();
        setMessage(result.message);
        return;
      }

      setSubmitted(true);
    } catch {
      setMessage("Não foi possível enviar seu contato. Tente novamente em instantes.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div id="interesse" tabIndex={-1} className="rounded-2xl border border-[#d6dfd8] bg-white p-6 sm:p-8">
      <h3 className="text-2xl font-bold">Tenho interesse</h3>
      {submitted ? (
        <p role="status" className="mt-3 leading-relaxed">
          Recebemos seu interesse. Nossa equipe vai entrar em contato pelo e-mail informado.
        </p>
      ) : (
        <form method="post" onSubmit={handleSubmit} className="mt-5 grid gap-4">
          <label className="block text-sm font-semibold">
            Nome
            <input className={inputClass} name="nome" autoComplete="name" required maxLength={120} />
          </label>
          <label className="block text-sm font-semibold">
            E-mail
            <input className={inputClass} name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label className="block text-sm font-semibold">
            Empresa <span className="font-normal text-[#45594d]">(opcional)</span>
            <input className={inputClass} name="empresa" autoComplete="organization" maxLength={120} />
          </label>
          <p className="text-sm leading-relaxed text-[#45594d]">Usaremos seus dados para responder ao seu interesse nos produtos da FocoTech.</p>
          <button type="submit" disabled={pending} className="rounded-full bg-[#142e24] px-5 py-3 font-bold text-white hover:bg-[#234837] disabled:opacity-60">
            {pending ? "Enviando…" : "Enviar meu contato"}
          </button>
          {message && <p role="alert" className="text-sm font-semibold text-red-800">{message}</p>}
        </form>
      )}
    </div>
  );
}
