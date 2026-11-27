import { IoMdSchool } from "react-icons/io";
import { GiTeacher } from "react-icons/gi";
import { MdSupportAgent } from "react-icons/md";
import { BiSolidBookAdd } from "react-icons/bi";
import type { IconType } from "react-icons";

interface BeneficioItem {
  icon: IconType;
  title: string;
  description: string;
}

const BENEFICIOS: BeneficioItem[] = [
  {
    icon: IoMdSchool,
    title: "Aprendizado Acelerado",
    description:
      "Estratégias práticas adaptadas ao seu ritmo, levando em conta seu estilo de aprendizagem e objetivos musicais.",
  },
  {
    icon: GiTeacher,
    title: "Instrutores Experientes",
    description:
      "Professores com anos de prática de palco e ensino, trazendo uma bagagem valiosa para sua evolução.",
  },
  {
    icon: MdSupportAgent,
    title: "Suporte Personalizado",
    description:
      "Acompanhamento individualizado e atento para tirar dúvidas e garantir uma jornada eficaz.",
  },
  {
    icon: BiSolidBookAdd,
    title: "Material de Estudos",
    description:
      "Acesso fácil e completo a apostilas, partituras, cifras e exercícios para maximizar seu aprendizado.",
  },
];

export default function Beneficios() {
  return (
    <section id="beneficios" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-brand-dark/70 uppercase">
            Por que escolher a Acorde
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
            Benefícios do curso
          </h2>
          <p className="mt-3 text-base leading-relaxed font-medium text-brand-muted sm:text-lg">
            Amplie sua criatividade e conquiste confiança para tocar qualquer
            melodia com nosso método.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFICIOS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/60 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/20 text-brand-dark">
                    <Icon className="text-2xl" />
                  </span>
                  <h3 className="text-lg leading-snug font-bold text-brand-dark">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed font-medium text-brand-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
