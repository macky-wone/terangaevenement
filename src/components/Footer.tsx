import { AGENCY_CONTACT, SERVICES, type ServiceId } from '../data/terangaData';
import { BrandMark } from './Header';

interface FooterProps {
  onSelectService: (serviceId: ServiceId) => void;
}

const USEFUL_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'Qui sommes-nous' },
  { href: '#services', label: 'Nos offres' },
  { href: '#avantages', label: 'Pourquoi nous choisir' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#faq', label: 'Questions fréquentes' },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com/terangaevents.sn' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/teranga-events-sn' },
  { name: 'Facebook', href: 'https://facebook.com/terangaevents.sn' },
];

export function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#4A0E1E] text-white/85 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Agency Identity */}
          <div className="lg:col-span-4">
            <a href="#accueil" className="inline-block mb-4">
              <BrandMark light />
            </a>
            <p className="text-sm leading-[1.7] text-white/70 max-w-sm tracking-[0.01em]">
              Agence d’organisation de mariages, cérémonies privées, conférences et événements
              professionnels à Dakar et partout au Sénégal.
            </p>
            <div className="mt-6 flex items-center gap-5 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 hover:text-[#FFC857] transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm text-white/70">
              {USEFUL_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">Prestations</h2>
            <ul className="space-y-2.5 text-sm text-white/70">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">Contact</h2>
            <address className="not-italic space-y-2.5 text-sm text-white/70 leading-relaxed">
              <p>{AGENCY_CONTACT.address}</p>
              <p className="tabular-nums">
                <a
                  href={`tel:${AGENCY_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {AGENCY_CONTACT.phone}
                </a>
              </p>
              <p className="tabular-nums">
                <a
                  href={`tel:${AGENCY_CONTACT.mobile.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {AGENCY_CONTACT.mobile}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="text-white hover:text-[#FFC857] transition-colors"
                >
                  {AGENCY_CONTACT.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Quiet Copyright & Legal Line */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Teranga Events · Dakar, Sénégal. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#contact" className="hover:text-white transition-colors">
              Demander un devis
            </a>
            <span aria-hidden="true">·</span>
            <a href="#faq" className="hover:text-white transition-colors">
              Conditions d’accompagnement
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
