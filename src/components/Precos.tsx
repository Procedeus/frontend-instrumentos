import { FaGuitar, FaCheck, FaPlus } from "react-icons/fa";
import { SiLevelsdotfyi } from "react-icons/si";
import { LuCrown } from "react-icons/lu";
import type { IconType } from "react-icons";

interface PlanoFeature {
  text: string;
  isPlus?: boolean;
}

interface PlanoItem {
  icon: IconType;
  name: string;
  tagline: string;
  price: string;
  featured?: boolean;
  badge?: string;
  features: PlanoFeature[];
}

const PLANOS: PlanoItem[] = [
  {
    icon: SiLevelsdotfyi,
    name: "Iniciante",
    tagline: "Ideal para quem está dando os primeiros passos na música.",
    price: "R$ 99,90",
    features: [
      { text: "Acesso às aulas básicas de 1 instrumento" },
      { text: "Material de estudo digital incluso" },
      { text: "Exercícios práticos guiados" },
      { text: "Suporte por e-mail em até 48h" },
    ],
  },
  {
    icon: FaGuitar,
    name: "Intermediário",
    tagline: "Para quem quer evoluir técnica, repertório e tocar com confiança.",
    price: "R$ 149,90",
    featured: true,
    badge: "Mais Popular",
    features: [
      { text: "Tudo do plano Iniciante" },
      { text: "Aulas avançadas e técnicas específicas", isPlus: true },
      { text: "Acesso a todos os instrumentos do catálogo", isPlus: true },
      { text: "Suporte por e-mail e chat ao vivo", isPlus: true },
      { text: "Certificado de conclusão por módulo" },
    ],
  },
  {
    icon: LuCrown,
    name: "Premium",
    tagline: "Experiência completa com mentoria individual e conteúdo exclusivo.",
    price: "R$ 199,90",
    features: [
      { text: "Tudo do plano Intermediário" },
      { text: "Sessões individuais de tutoria ao vivo", isPlus: true },
      { text: "Material impresso e digital exclusivo", isPlus: true },
      { text: "Feedback personalizado em vídeos enviados", isPlus: true },
      { text: "Acesso antecipado a masterclasses" },
    ],
  },
];

export default function Precos() {
  return (
    <section id="precos" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-brand-dark/70 uppercase">
            Planos e Assinaturas
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
            Escolha o Plano Ideal para Você
          </h2>
          <p className="mt-3 text-base leading-relaxed font-medium text-brand-muted sm:text-lg">
            Comece hoje mesmo com acesso imediato. Cancele ou mude de plano
            quando quiser.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PLANOS.map((plano) => {
            const Icon = plano.icon;
            return (
              <div
                key={plano.name}
                className={`relative flex flex-col justify-between rounded-2xl border bg-white p-7 transition-all duration-200 hover:-translate-y-1 ${
                  plano.featured
                    ? "border-brand-primary shadow-lg ring-2 ring-brand-primary/30"
                    : "border-slate-200/80 shadow-xs hover:border-brand-primary/60 hover:shadow-md"
                }`}
              >
                {plano.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-primary px-4 py-1 text-xs font-extrabold tracking-wide text-brand-dark uppercase shadow-xs">
                    {plano.badge}
                  </span>
                )}

                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        plano.featured
                          ? "bg-brand-primary text-brand-dark"
                          : "bg-brand-primary/20 text-brand-dark"
                      }`}
                    >
                      <Icon className="text-2xl" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-brand-dark">
                        {plano.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed font-medium text-brand-muted">
                    {plano.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1 border-b border-slate-100 pb-6">
                    <span className="text-4xl font-extrabold tracking-tight text-brand-dark">
                      {plano.price}
                    </span>
                    <span className="text-sm font-semibold text-brand-muted">
                      /mês
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-col gap-3.5">
                    {plano.features.map((feature) => (
                      <li
                        key={feature.text}
                        className="flex items-start gap-2.5 text-sm leading-snug"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            feature.isPlus
                              ? "bg-brand-primary text-brand-dark"
                              : "bg-slate-100 text-brand-dark"
                          }`}
                        >
                          {feature.isPlus ? (
                            <FaPlus className="text-[10px]" />
                          ) : (
                            <FaCheck className="text-[10px]" />
                          )}
                        </span>
                        <span
                          className={
                            feature.isPlus
                              ? "font-semibold text-brand-dark"
                              : "font-medium text-brand-muted"
                          }
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#precos"
                  className={`mt-8 block rounded-xl px-6 py-3.5 text-center text-base font-bold transition-all duration-200 ${
                    plano.featured
                      ? "bg-brand-primary text-brand-dark shadow-md shadow-brand-primary/25 hover:opacity-90"
                      : "bg-brand-dark text-white hover:bg-brand-dark/90"
                  }`}
                >
                  Assinar {plano.name}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
