import { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/terangaData';
import { ResilientImage } from './ResilientImage';

type ServiceFilter = 'tous' | 'Privé' | 'Professionnel';

interface ServicesSectionProps {
  highlightedServiceId: ServiceId | null;
  onRequestServiceQuote: (serviceId: ServiceId) => void;
}

const FILTER_TABS: { id: ServiceFilter; label: string }[] = [
  { id: 'tous', label: 'Toutes les offres' },
  { id: 'Privé', label: 'Privés' },
  { id: 'Professionnel', label: 'Professionnels' },
];

const SERVICE_CTA_LABELS: Record<ServiceId, string> = {
  mariages: 'Demander un devis Mariages',
  ceremonies: 'Demander un devis Cérémonies',
  conferences: 'Demander un devis Conférences',
  professionnels: 'Demander un devis Événements pro',
};

export function ServicesSection({
  highlightedServiceId,
  onRequestServiceQuote,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('tous');

  useEffect(() => {
    if (!highlightedServiceId) return;
    const match = SERVICES.find((s) => s.id === highlightedServiceId);
    if (match && activeFilter !== 'tous' && match.category !== activeFilter) {
      setActiveFilter('tous');
    }
  }, [highlightedServiceId, activeFilter]);

  const visibleServices =
    activeFilter === 'tous'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="scroll-mt-20 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B45309] mb-3">
              Nos domaines d’expertise
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-semibold leading-[1.12] tracking-tight text-[#2B1210] mb-4">
              Quatre métiers, une seule exigence d’exécution.
            </h2>
            <p className="text-base leading-[1.65] text-[#6B4A40]">
              Découvrez nos prestations sur mesure pour vos célébrations privées et vos temps forts
              corporate. Sélectionnez une offre pour pré-remplir votre demande de devis.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les offres par catégorie"
            className="inline-flex items-center gap-1 p-1 bg-[#FDEBD8] rounded-3xl self-start lg:self-auto max-w-full overflow-x-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#2B1210] shadow-xs'
                      : 'text-[#6B4A40] hover:text-[#2B1210]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial 2-Column Grid of Service Offerings */}
        <div
          data-testid="services-grid"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10"
        >
          {visibleServices.map((service) => {
            const isHighlighted = highlightedServiceId === service.id;
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className={`scroll-mt-24 flex flex-col bg-white rounded-3xl border transition-colors duration-200 overflow-hidden ${
                  isHighlighted
                    ? 'border-[#D9480F] ring-1 ring-[#D9480F]/25'
                    : 'border-[#F3DCC4]'
                }`}
              >
                {/* 4:3 Editorial Photograph */}
                <div className="aspect-[16/10] bg-[#FDEBD8] overflow-hidden">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Quiet Unboxed Metadata Line (Zero Pills) */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B4A40] mb-3">
                      <span className="font-medium text-[#2B1210]">{service.category}</span>
                      <span aria-hidden="true" className="text-[#B45309]">·</span>
                      <span className="tabular-nums">{service.capacityRange}</span>
                      <span aria-hidden="true" className="text-[#B45309]">·</span>
                      <span>{service.leadTime}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[28px] font-semibold tracking-tight text-[#2B1210] mb-3">
                      <span className="text-[#B45309] mr-2 lining-nums tabular-nums">{service.index}</span>
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] leading-[1.68] text-[#6B4A40] mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 pt-5 border-t border-[#F3DCC4] mb-7">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#2B1210]/90 leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-[#D9480F] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onRequestServiceQuote(service.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#D9480F] bg-[#FDE8D3] hover:bg-[#D9480F] hover:text-white rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{SERVICE_CTA_LABELS[service.id]}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
