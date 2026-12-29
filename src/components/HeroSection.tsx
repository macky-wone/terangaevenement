import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA, SERVICES, type ServiceId } from '../data/terangaData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onSelectService: (serviceId: ServiceId) => void;
}

export function HeroSection({ onRequestQuote, onSelectService }: HeroSectionProps) {
  return (
    <section id="accueil" className="relative scroll-mt-20 overflow-hidden bg-[#4A0E1E] text-white">
      <ResilientImage
        src={HERO_MEDIA.src}
        alt={HERO_MEDIA.alt}
        loading="eager"
        fallbackTitle="Teranga Events"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#4A0E1E]/95 via-[#4A0E1E]/75 to-[#D9480F]/20" />
      <div aria-hidden="true" className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#FFC857]/25 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-12 lg:pt-28 lg:pb-16">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs sm:text-sm font-medium text-[#FFC857] border border-white/20 mb-6">
          <span aria-hidden="true">✦</span> Dakar · Petite-Côte · Saint-Louis
        </p>

        <h1 className="font-serif max-w-3xl text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1.02] tracking-tight mb-6">
          Vos plus beaux moments, portés par la{' '}
          <span className="text-[#FFC857]">Teranga</span>.
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-white/85 max-w-[52ch] mb-9">
          Mariages, cérémonies familiales, conférences et événements professionnels : nous
          concevons et coordonnons chaque détail, du premier croquis au dernier invité.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold text-[#2B1210] bg-[#FFC857] hover:bg-[#FFD77F] rounded-full shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Demander un devis</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
          <a
            href="#services"
            className="inline-flex items-center px-8 py-4 text-base font-semibold text-white border-2 border-white/60 hover:bg-white hover:text-[#4A0E1E] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Découvrir nos offres
          </a>
        </div>

        <p className="mt-6 text-sm text-white/75">
          <span className="font-semibold text-white">Réponse sous 48 h ouvrées</span> · Échange découverte gratuit
        </p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.id)}
              className="group text-left rounded-2xl bg-white/10 hover:bg-white backdrop-blur border border-white/20 p-5 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-serif text-lg font-bold text-[#FFC857] group-hover:text-[#D9480F]">
                  {service.index}
                </span>
                <span className="text-sm font-bold text-white group-hover:text-[#2B1210]">
                  {service.title}
                </span>
              </div>
              <p className="text-xs text-white/75 group-hover:text-[#6B4A40]">
                {service.capacityRange} · {service.category}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
