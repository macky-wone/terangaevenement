import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/terangaData';

interface FaqSectionProps {
  onRequestQuote: () => void;
}

export function FaqSection({ onRequestQuote }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-28 bg-white border-y border-[#F3DCC4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#B45309] mb-3">
              Questions fréquentes
            </p>
            <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-[#2B1210] mb-4">
              Tout savoir avant de lancer votre projet.
            </h2>
            <p className="text-base leading-[1.68] text-[#6B4A40] mb-7">
              Délais, zones d’intervention, formules d’accompagnement et fonctionnement du devis.
            </p>
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center py-2 text-sm font-semibold text-[#D9480F] border-b border-[#D9480F]/40 hover:border-[#D9480F] transition-colors cursor-pointer"
            >
              Vous avez une autre question ? Contactez-nous
            </button>
          </div>

          {/* Right Accessible Disclosure Accordion */}
          <div className="lg:col-span-8 divide-y divide-[#F3DCC4] border-y border-[#F3DCC4]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-5 text-left flex items-center justify-between gap-6 group cursor-pointer"
                    >
                      <span className="text-base font-semibold text-[#2B1210] group-hover:text-[#D9480F] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6B4A40] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#D9480F]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-6 pr-8 text-sm sm:text-[15px] leading-[1.72] text-[#6B4A40]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
