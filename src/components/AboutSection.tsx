import { ABOUT_MEDIA } from '../data/terangaData';
import { ResilientImage } from './ResilientImage';

const PILLARS = [
  {
    title: 'Hospitalité authentique',
    detail:
      'Chaque invité est accueilli avec la générosité, la fluidité et l’attention aux détails propres à la culture sénégalaise.',
  },
  {
    title: 'Scénographie architecturale',
    detail:
      'Des espaces épurés, des matières naturelles et une mise en lumière étudiée pour sublimer chaque lieu sans surcharge.',
  },
  {
    title: 'Maîtrise opérationnelle',
    detail:
      'Retroplanning partagé, gestion des fournisseurs et conducteur minute par minute pour vous libérer de toute charge mentale.',
  },
];

export function AboutSection() {
  return (
    <section id="a-propos" className="scroll-mt-20 py-20 lg:py-28 bg-white border-y border-[#F3DCC4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Studio Craft Photography */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="overflow-hidden rounded-3xl bg-[#FDEBD8] aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
              <ResilientImage
                src={ABOUT_MEDIA.src}
                alt={ABOUT_MEDIA.alt}
                fallbackTitle="Savoir-faire Teranga Events"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#6B4A40]">
              Mise en place des arts de la table et scénographie florale · Atelier Dakar Plateau
            </p>
          </div>

          {/* Right Column: Agency Presentation */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#B45309] mb-3">
              Qui sommes-nous ?
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-semibold leading-[1.12] tracking-tight text-[#2B1210] mb-6">
              L’art de recevoir, orchestré avec précision depuis Dakar.
            </h2>

            <div className="space-y-4 text-base leading-[1.7] text-[#6B4A40] max-w-[65ch]">
              <p>
                Fondée en 2018 à Dakar, <strong className="font-semibold text-[#2B1210]">Teranga Events</strong>{' '}
                est une agence d’organisation et de scénographie événementielle qui accompagne aussi
                bien les familles que les dirigeants d’entreprises et institutions internationales.
              </p>
              <p>
                Notre conviction est simple : un événement réussi ne laisse jamais paraître l’effort
                logistique qu’il demande. Que nous préparions un mariage sur la Petite-Côte ou un
                sommet économique au cœur de la capitale, notre équipe conçoit des rendez-vous fluides,
                chaleureux et fidèles à votre identité.
              </p>
            </div>

            {/* 3 Pillars Separated by Clean Hairlines */}
            <div className="mt-10 pt-8 border-t border-[#F3DCC4] grid grid-cols-1 sm:grid-cols-3 gap-8">
              {PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="text-sm font-semibold text-[#2B1210] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B4A40]">
                    {pillar.detail}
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
