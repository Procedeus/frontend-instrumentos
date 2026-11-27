"use client";

import { useState, type FormEvent } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#instrumentos", label: "Instrumentos" },
] as const;

const FOOTER_LINK_CLASS =
  "text-sm font-medium text-white/75 transition-colors duration-200 hover:text-brand-primary focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-white/10 bg-brand-dark px-4 pt-14 pb-8 lg:px-10">
      <div className="mx-auto max-w-[1090px]">
        <div className="grid grid-cols-1 gap-10 pb-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Marca e descrição */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <a
              href="#home"
              className="inline-block font-display text-xl font-extrabold tracking-tight text-white transition-colors duration-200 hover:text-brand-primary focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              Curso de Instrumentos
            </a>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Aprenda no seu ritmo com aulas práticas, teoria aplicada e acompanhamento direto.
            </p>
          </div>

          {/* Navegação */}
          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-col items-center gap-4 lg:col-span-3 lg:items-start"
          >
            <span className="text-xs font-semibold tracking-widest text-brand-primary uppercase">
              Navegação
            </span>
            <ul className="flex flex-wrap justify-center gap-6 lg:flex-col lg:gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={FOOTER_LINK_CLASS}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter */}
          <div className="lg:col-span-5">
            <span className="block text-center text-xs font-semibold tracking-widest text-brand-primary uppercase lg:text-left">
              Novidades e aulas
            </span>
            <p className="mt-2 text-center text-sm text-white/70 lg:text-left">
              Receba dicas semanais e avisos de novas turmas.
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                aria-label="Seu melhor e-mail"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={submitted ? "E-mail cadastrado!" : "Seu melhor e-mail"}
                className="w-full rounded-lg border border-white/10 bg-brand-input px-4 py-2.5 text-sm text-white placeholder:text-slate-400 transition-colors duration-200 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-lg bg-brand-primary px-6 py-2.5 text-sm font-bold text-brand-dark transition-colors duration-200 hover:bg-brand-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
              >
                Enviar
              </button>
            </form>
            {submitted && (
              <p className="mt-2 text-center text-xs font-medium text-brand-primary lg:text-left">
                Obrigado! Você receberá nossas novidades em breve.
              </p>
            )}
          </div>
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Curso de Instrumentos. Todos os direitos reservados.</p>
          <p>Feito para quem ama música.</p>
        </div>
      </div>
    </footer>
  );
}
