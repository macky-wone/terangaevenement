import { TESTIMONIALS } from '../data/terangaData';

export function TestimonialsSection() {
  return (
    <section id="temoignages" className="scroll-mt-20 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#B45309] mb-3">
            Retours d’expérience
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-semibold leading-[1.12] tracking-tight text-[#2B1210] mb-4">
            Ce que retiennent nos clients après le jour J.
          </h2>
          <p className="text-base leading-[1.65] text-[#6B4A40]">
            Familles, directions générales et organisateurs de forums témoignent de notre
            accompagnement sur le terrain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-[#F3DCC4] rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#6B4A40] mb-5">
                  <span className="text-[#D9480F] font-semibold">{item.eventType}</span>
                </p>
                <blockquote className="text-[15px] leading-[1.72] text-[#2B1210] mb-6">
                  « {item.quote} »
                </blockquote>
              </div>

              <figcaption className="pt-5 border-t border-[#F3DCC4]">
                <p className="text-sm font-semibold text-[#2B1210]">{item.author}</p>
                <p className="text-xs text-[#6B4A40] mt-0.5">
                  {item.role} · {item.organization}
                </p>
                <p className="text-xs text-[#B45309] font-medium mt-3 tabular-nums">
                  {item.outcome}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
