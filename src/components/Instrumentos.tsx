import { FaGuitar, FaDrum, FaMicrophoneAlt } from "react-icons/fa";
import { GiSaxophone, GiPianoKeys } from "react-icons/gi";
import { MdGraphicEq } from "react-icons/md";
import type { IconType } from "react-icons";

interface InstrumentoCategory {
  icon: IconType;
  title: string;
  description: string;
  examples?: string;
}

const INSTRUMENTOS: InstrumentoCategory[] = [
  {
    icon: FaGuitar,
    title: "Cordas",
    description:
      "Instrumentos tocados ao vibrar as cordas para produzir som com expressividade.",
    examples: "Violão, violino, violoncelo, baixo, harpa e ukulele.",
  },
  {
    icon: GiSaxophone,
    title: "Sopro",
    description:
      "Produzem som através do ar soprado por meio de uma embocadura.",
    examples: "Flauta, saxofone, clarinete, trompete, trombone e oboé.",
  },
  {
    icon: GiPianoKeys,
    title: "Teclas",
    description:
      "Execute melodias e acordes formando harmonias completas.",
    examples: "Piano, teclado, órgão e sintetizador.",
  },
  {
    icon: FaDrum,
    title: "Percussão",
    description:
      "Base rítmica produzida através de batidas, golpes ou agitação.",
    examples: "Bateria, tambor, pandeiro, chocalho e maracas.",
  },
  {
    icon: MdGraphicEq,
    title: "Eletrônicos",
    description:
      "Usam tecnologia eletrônica para gerar, modelar ou modificar o som.",
    examples: "Sintetizador, sampler, drum machine e teclado eletrônico.",
  },
  {
    icon: FaMicrophoneAlt,
    title: "Voz",
    description:
      "A voz humana é um instrumento versátil para diversos estilos e gêneros musicais.",
    examples: "Técnica vocal, respiração, afinação e interpretação.",
  },
];

export default function Instrumentos() {
  return (
    <section id="instrumentos" className="bg-slate-50/70 px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-brand-dark/70 uppercase">
            Catálogo de Formação
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
            Desvende a Música
          </h2>
          <p className="mt-3 text-base leading-relaxed font-medium text-brand-muted sm:text-lg">
            Aprenda a tocar diversos instrumentos musicais com trilhas
            estruturadas do básico ao avançado.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INSTRUMENTOS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/60 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/20 text-brand-dark">
                      <Icon className="text-2xl" />
                    </span>
                    <h3 className="text-xl font-bold text-brand-dark">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed font-medium text-brand-muted">
                    {item.description}
                  </p>
                </div>

                {item.examples && (
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed font-semibold text-brand-dark/80">
                    {item.examples}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
