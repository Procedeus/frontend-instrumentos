"use client";

import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { FaMusic, FaArrowRight, FaStar, FaCheckCircle } from "react-icons/fa";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#instrumentos", label: "Instrumentos" },
  { href: "#precos", label: "Preços" },
];

const TRUST_ITEMS = [
  { icon: FaStar, text: "4.9/5 de avaliação" },
  { icon: FaCheckCircle, text: "+2.500 alunos ativos" },
  { icon: FaCheckCircle, text: "Acesso imediato" },
];

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const toggleMenu = () => setMobileMenu((prev) => !prev);
  const closeMenu = () => setMobileMenu(false);

  return (
    <header
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-white pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Decorative ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-brand-primary/15 blur-3xl"
      />

      {/* Desktop Sticky Navbar */}
      <nav className="fixed top-0 left-0 z-50 hidden w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-3">
          <a
            href="#home"
            className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-brand-dark"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/20 text-brand-dark">
              <FaMusic className="text-sm" />
            </span>
            <span>Acorde</span>
          </a>

          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-brand-muted transition-colors duration-200 hover:bg-slate-100 hover:text-brand-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#precos"
            className="rounded-lg bg-brand-dark px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-brand-dark/90"
          >
            Começar Agora
          </a>
        </div>
      </nav>

      {/* Mobile Navbar Bar */}
      <div className="fixed top-0 left-0 z-50 flex w-full items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-md md:hidden">
        <a
          href="#home"
          className="flex items-center gap-2 text-base font-extrabold text-brand-dark"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-primary/20 text-brand-dark">
            <FaMusic className="text-xs" />
          </span>
          <span>Acorde</span>
        </a>

        <button
          type="button"
          aria-label={mobileMenu ? "Fechar menu" : "Abrir menu"}
          onClick={toggleMenu}
          className="flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-brand-dark shadow-xs"
        >
          {mobileMenu ? (
            <AiOutlineClose className="text-lg" />
          ) : (
            <GiHamburgerMenu className="text-lg" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenu && (
        <nav className="fixed inset-x-0 top-[57px] z-40 border-b border-slate-200 bg-white/95 px-6 py-5 shadow-lg backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2 text-base font-semibold text-brand-dark transition-colors duration-200 hover:bg-slate-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#precos"
                onClick={closeMenu}
                className="block rounded-lg bg-brand-primary px-4 py-2.5 text-center text-base font-bold text-brand-dark"
              >
                Começar Agora
              </a>
            </li>
          </ul>
        </nav>
      )}

      {/* Hero Content */}
      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/40 bg-brand-primary/15 px-3.5 py-1 text-xs font-bold tracking-wide text-brand-dark uppercase">
          Método Prático • Do Zero ao Palco
        </span>

        <h1 className="animate-title mt-5 text-4xl leading-[1.12] font-extrabold tracking-tight text-brand-dark sm:text-5xl lg:text-[54px]">
          Aprenda a Tocar o{" "}
          <span className="underline decoration-brand-primary decoration-4 underline-offset-4">
            Instrumento dos Seus Sonhos
          </span>{" "}
          em Poucas Semanas
        </h1>

        <p className="animate-title mt-5 max-w-2xl text-lg leading-relaxed font-normal text-brand-muted sm:text-xl">
          Cursos completos de violão, piano, bateria e mais — com aulas passo a
          passo, material exclusivo e acompanhamento de instrutores experientes.
        </p>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#precos"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-7 py-3.5 text-lg font-bold text-brand-dark shadow-md shadow-brand-primary/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Ver Planos e Preços
            <FaArrowRight className="text-sm" />
          </a>
          <a
            href="#instrumentos"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-lg font-semibold text-brand-dark transition-colors duration-200 hover:bg-slate-50"
          >
            Explorar Instrumentos
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-slate-200/80 pt-6">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-center gap-1.5 text-sm font-medium text-brand-muted"
              >
                <Icon className="text-brand-dark" />
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
