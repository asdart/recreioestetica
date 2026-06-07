"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getWhatsAppUrl } from "@/features/whatsapp/whatsapp-utils";
import { WHATSAPP_NUMBER, WHATSAPP_BASE_URL } from "@/lib/constants";

const CONTACT_INFO = [
  {
    label: "Endereço",
    value: "Av. das Américas, 3500 — Barra da Tijuca\nRio de Janeiro, RJ — 22640-102",
  },
  {
    label: "Telefone",
    value: "(21) 3333-4444",
  },
  {
    label: "E-mail",
    value: "contato@recreioestetica.com.br",
  },
];

export default function ContatoPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const whatsappUrl = `${WHATSAPP_BASE_URL}/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de entrar em contato.")}`;

  return (
    <div data-header-theme="dark" className="bg-[#f5f4f0]">
      {/* ─── Hero ─────────────────────────────────────── */}
      <div className="mx-auto max-w-[1360px] px-10 pt-20 pb-16 md:pt-28 md:pb-16">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-3 text-center">
          <nav className="flex items-center gap-1 font-sans text-xs tracking-[0.4px]">
            <Link href="/" className="text-[#6a6662] transition-colors hover:text-[#2b2927]">
              Início
            </Link>
            <span className="text-[#6a6662]">/</span>
            <span className="text-[#2b2927]">Contato</span>
          </nav>
          <h1 className="font-heading text-4xl leading-[1.08] tracking-[-1.2px] text-[#2b2927] md:text-5xl">
            Como podemos ajudar?
          </h1>
          <p className="max-w-[440px] font-sans text-base leading-7 text-[#6a6662]">
            Nossa equipe está disponível para tirar dúvidas, receber pedidos e apoiar profissionais da saúde.
          </p>
        </div>
      </div>

      {/* ─── Divider ──────────────────────────────────── */}
      <div className="border-t border-[#edeae5]" />

      {/* ─── Content ──────────────────────────────────── */}
      <div className="mx-auto max-w-[1360px] px-10 py-16 md:py-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">

          {/* Left — WhatsApp CTA + contact info */}
          <div className="flex flex-col gap-10">
            {/* WhatsApp CTA */}
            <div className="flex flex-col gap-6 rounded-3xl border border-[#e4dfd8] bg-[#fdfcfb] p-8">
              <div className="flex flex-col gap-1">
                <p className="font-sans text-base font-semibold leading-6 text-[#2b2927]">
                  Prefere falar pelo WhatsApp?
                </p>
                <p className="font-sans text-sm leading-6 text-[#6a6662]">
                  Respondemos em até 1 hora em dias úteis.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-sans text-base font-medium tracking-[0.4px] text-white transition-colors hover:bg-[#20BD5A]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M3.70312 20.3437L4.90781 15.9421C3.88486 14.1646 3.53936 12.0767 3.93514 10.0641C4.33092 8.05146 5.44123 6.25015 7.061 4.99285C8.68077 3.73554 10.7006 3.10719 12.7473 3.22384C14.794 3.34049 16.7294 4.19427 18.196 5.62748C19.6626 7.06069 20.5613 8.97651 20.7261 11.0211C20.8909 13.0656 20.3107 15.1007 19.0926 16.7506C17.8745 18.4004 16.1009 19.5535 14.0993 19.9968C12.0977 20.4402 10.0033 20.1438 8.20313 19.1624M5.74219 18.3281L8.41406 17.6249C9.88448 18.5802 11.6578 18.9541 13.3887 18.6737C15.1196 18.3933 16.6843 17.4788 17.7779 16.1082C18.8716 14.7376 19.416 13.009 19.3052 11.2591C19.1944 9.50909 18.4363 7.86299 17.1785 6.64128C15.9207 5.41957 14.2532 4.7097 12.5007 4.6499C10.7483 4.59009 9.03627 5.18464 7.69809 6.31776C6.35992 7.45089 5.49134 9.04148 5.2615 10.7798C5.03165 12.5182 5.45699 14.2798 6.45469 15.7218M10.8141 9.7687C10.9078 10.0031 10.8141 10.2374 10.2984 10.8093C10.0172 11.0906 10.1109 11.1843 10.6078 11.8874C11.1047 12.5906 11.9203 13.2468 12.6703 13.5984C13.4203 13.9499 13.3734 13.9265 13.6875 13.5515C14.3906 12.7546 14.2031 12.5671 14.9063 12.8859L16.1719 13.4953C16.5469 13.6828 16.5656 13.6828 16.5703 13.9171C16.575 14.1515 16.4906 14.7609 16.2422 15.0234C15.9938 15.2859 15.0703 16.1859 13.4297 15.5859C11.7891 14.9859 10.6641 14.5078 8.78906 11.9765C6.91406 9.44526 8.71406 7.94526 8.95781 7.85151C9.20156 7.75776 9.28594 7.7812 9.75469 7.79057C9.87969 7.79057 9.98906 7.8687 10.0828 8.02495"
                    fill="#FDFCFB"
                  />
                </svg>
                Mande uma mensagem
              </a>
            </div>

            {/* Contact info */}
            <div className="flex flex-col gap-6">
              {CONTACT_INFO.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <p className="font-sans text-xs font-medium uppercase tracking-[1.32px] text-[#6a6662]">
                    {label}
                  </p>
                  <p className="font-sans text-sm leading-6 text-[#2b2927] whitespace-pre-line">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <form
            className="flex max-w-[640px] flex-col gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              const url = getWhatsAppUrl(
                `Olá! Meu nome é ${form.name}.\n\nAssunto: ${form.subject}\n\n${form.message}\n\nE-mail para retorno: ${form.email}`
              );
              window.open(url, "_blank");
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="name"
                  className="font-sans text-xs font-medium uppercase tracking-[1.32px] text-[#6a6662]"
                >
                  Nome
                </Label>
                <Input
                  id="name"
                  placeholder="Nome completo"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  required
                  className="h-12 rounded-2xl border-[#e4dfd8] bg-[#fdfcfb] px-5 font-sans text-sm text-[#2b2927] placeholder:text-[#8f877e] focus-visible:border-[#2b2927] focus-visible:ring-0"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="email"
                  className="font-sans text-xs font-medium uppercase tracking-[1.32px] text-[#6a6662]"
                >
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  required
                  className="h-12 rounded-2xl border-[#e4dfd8] bg-[#fdfcfb] px-5 font-sans text-sm text-[#2b2927] placeholder:text-[#8f877e] focus-visible:border-[#2b2927] focus-visible:ring-0"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label
                htmlFor="subject"
                className="font-sans text-xs font-medium uppercase tracking-[1.32px] text-[#6a6662]"
              >
                Assunto
              </Label>
              <Input
                id="subject"
                placeholder="Como podemos ajuda-lo?"
                value={form.subject}
                onChange={(e) => update("subject", e.target.value)}
                required
                className="h-12 rounded-2xl border-[#e4dfd8] bg-[#fdfcfb] px-5 font-sans text-sm text-[#2b2927] placeholder:text-[#8f877e] focus-visible:border-[#2b2927] focus-visible:ring-0"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label
                htmlFor="message"
                className="font-sans text-xs font-medium uppercase tracking-[1.32px] text-[#6a6662]"
              >
                Mensagem
              </Label>
              <textarea
                id="message"
                rows={6}
                placeholder="Escreva sua mensagem"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                required
                className="min-h-[168px] w-full resize-none rounded-2xl border border-[#e4dfd8] bg-[#fdfcfb] px-5 py-3 font-sans text-sm text-[#2b2927] placeholder:text-[#8f877e] outline-none transition-colors focus:border-[#2b2927]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-12 w-fit min-w-[144px] items-center justify-center rounded-full bg-[#2b2927] px-6 font-sans text-base tracking-[0.4px] text-[#f5f4f0] transition-colors hover:bg-[#3a3835]"
            >
              Enviar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
