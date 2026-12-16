import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA, SERVICES, type ServiceId } from '../data/terangaData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onSelectService: (serviceId: ServiceId) => void;
}

export function HeroSection({ onRequestQuote, onSelectService }: HeroSectionProps) {
  return (
    <section id="accueil" className="scroll-mt-20 pt-6 pb-10 lg:pt-10 lg:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Asymmetric 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition & Single Primary CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm text-[#52575C] font-medium mb-4">
                <span>Dakar</span>
                <span aria-hidden="true" className="mx-2 text-[#9A7127]">·</span>
                <span>Petite-Côte</span>
                <span aria-hidden="true" className="mx-2 text-[#9A7127]">·</span>
                <span>Saint-Louis</span>
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,3.9vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-[#141618] mb-5">
                Des événements pensés avec exigence, portés par la Teranga.
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.65] text-[#52575C] max-w-[46ch] mb-7">
                Teranga Events conçoit et coordonne vos mariages, cérémonies familiales, conférences
                internationales et événements professionnels clé en main. Une direction artistique
                soignée et une régie irréprochable, du premier croquis au dernier invité.
              </p>

              <div className="flex flex-wrap items-center gap-5 sm:gap-6">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center py-2 text-sm font-semibold text-[#141618] border-b border-[#141618]/30 hover:border-[#0F5132] hover:text-[#0F5132] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Découvrir nos offres
                </a>
              </div>
            </div>

            <div className="mt-7 lg:mt-8 pt-5 border-t border-[#E4E0D8] flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#52575C]">
              <span className="tabular-nums font-medium text-[#141618]">
                Réponse garantie sous 48 h ouvrées
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#9A7127]">·</span>
              <span>Échange découverte gratuit</span>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Architectural Hero Photography */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative overflow-hidden rounded-lg bg-[#E9E5DD] aspect-[16/10] lg:aspect-auto lg:h-full min-h-[250px] sm:min-h-[380px] lg:max-h-[540px]">
              <ResilientImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                loading="eager"
                fallbackTitle="Réception au crépuscule — Teranga Events"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-[#52575C]">
              <span>Réception & dîner de gala face à l’Atlantique, Dakar</span>
              <span className="hidden sm:inline">Direction artistique Teranga Events</span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Specialty Index Strip Below the Split */}
        <div className="mt-9 lg:mt-11 pt-6 border-t border-[#E4E0D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.id)}
              className="group text-left flex flex-col justify-between p-3 sm:-m-3 rounded-md hover:bg-[#F2F0EC] transition-colors duration-150 cursor-pointer"
            >
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-serif text-base font-semibold text-[#9A7127] lining-nums tabular-nums">
                    {service.index}
                  </span>
                  <span className="text-sm font-semibold text-[#141618] group-hover:text-[#0F5132] transition-colors">
                    {service.title}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#52575C] tabular-nums">
                  {service.capacityRange} · {service.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
