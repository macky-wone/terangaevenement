import { ADVANTAGES, KEY_METRICS } from '../data/terangaData';

export function MetricsAndAdvantagesSection() {
  return (
    <section id="avantages" className="scroll-mt-20">
      {/* Deep Obsidian Key Figures Band */}
      <div className="bg-[#4A0E1E] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/15">
            <div>
              <p className="text-sm font-medium text-[#FFC857] tracking-[0.01em] mb-2">
                Chiffres clés
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight text-white">
                Des résultats mesurés sur le terrain depuis 2018.
              </h2>
            </div>
            <p className="text-sm text-white/75 max-w-md leading-relaxed tracking-[0.01em]">
              Indicateurs consolidés sur l’ensemble de nos productions privées et corporate au
              Sénégal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-10">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#FFC857] lining-nums tabular-nums leading-none mb-3">
                  {metric.value}
                </span>
                <span className="text-sm font-semibold text-white tracking-[0.01em] mb-1.5">
                  {metric.label}
                </span>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed tracking-[0.01em]">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Teranga Events — 2x2 Architectural Grid */}
      <div className="py-20 lg:py-28 bg-white border-b border-[#F3DCC4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#B45309] mb-3">
                Pourquoi nous choisir
              </p>
              <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-[#2B1210] mb-5">
                La sérénité d’une agence engagée à vos côtés.
              </h2>
              <p className="text-base leading-[1.68] text-[#6B4A40]">
                Confier un événement majeur exige autant de confiance humaine que de méthode. Voici
                les quatre engagements qui encadrent chacune de nos missions.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {ADVANTAGES.map((item) => (
                <div
                  key={item.index}
                  className="pt-6 border-t border-[#F3DCC4] flex flex-col justify-start"
                >
                  <span className="font-serif text-xl font-semibold text-[#B45309] lining-nums tabular-nums mb-2">
                    {item.index}
                  </span>
                  <h3 className="text-base font-semibold text-[#2B1210] mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#6B4A40]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
