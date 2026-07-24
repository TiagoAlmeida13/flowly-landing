"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  function validate() {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = "Conta seu nome pra gente saber quem é.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Precisamos do seu e-mail pra responder.";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Esse e-mail não parece válido.";
    }

    if (!message.trim()) {
      newErrors.message = "Conta um pouco sobre o que precisa.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!validate()) return;

    setStatus("submitting");

    try {
      // Simulação de envio — troque por uma chamada real (EmailJS, Resend, etc.)
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[#7C5CFC]/40 bg-[#7C5CFC]/[0.06] p-10 text-center">
        <p className="font-[family-name:var(--font-display)] text-xl font-semibold">
          Mensagem enviada.
        </p>
        <p className="mt-2 text-sm text-[#9C93B8]">
          Alguém do time entra em contato em breve.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-[#C9B8FF] underline underline-offset-4"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-[#9C93B8]">
          Nome
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-[#F3F0FF] outline-none transition focus:border-[#7C5CFC]"
          placeholder="Seu nome"
        />
        {errors.name && (
          <p className="mt-1.5 text-sm text-[#FF8080]">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-[#9C93B8]">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-[#F3F0FF] outline-none transition focus:border-[#7C5CFC]"
          placeholder="voce@empresa.com"
        />
        {errors.email && (
          <p className="mt-1.5 text-sm text-[#FF8080]">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm text-[#9C93B8]"
        >
          Mensagem
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-[#F3F0FF] outline-none transition focus:border-[#7C5CFC]"
          placeholder="Conta um pouco sobre seu time..."
        />
        {errors.message && (
          <p className="mt-1.5 text-sm text-[#FF8080]">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-[#FFB84D] py-3.5 font-medium text-[#14101F] transition hover:bg-[#FFB84D]/90 disabled:opacity-60"
      >
        {status === "submitting" ? "Enviando..." : "Enviar mensagem"}
      </button>
    </form>
  );
}
