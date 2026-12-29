import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { href: '#a-propos', label: 'À propos' },
  { href: '#services', label: 'Services' },
  { href: '#avantages', label: 'Avantages' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#faq', label: 'FAQ' },
];

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="26"
          height="26"
          rx="4"
          stroke={light ? '#F7D58B' : '#D9480F'}
          strokeWidth="1.4"
        />
        <path
          d="M8 20V14C8 10.686 10.686 8 14 8C17.314 8 20 10.686 20 14V20"
          stroke={light ? '#FFFFFF' : '#2B1210'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M14 8V20M10.5 14.5H17.5"
          stroke={light ? '#FFC857' : '#B45309'}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-serif text-[22px] font-semibold tracking-tight leading-none ${
          light ? 'text-white' : 'text-[#2B1210]'
        }`}
      >
        Teranga Events
      </span>
    </span>
  );
}

export function Header({ onRequestQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileQuote = () => {
    setMobileMenuOpen(false);
    onRequestQuote();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8F0]/95 backdrop-blur-sm border-b border-[#F3DCC4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#accueil"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 rounded-sm"
          aria-label="Teranga Events — Retour à l’accueil"
        >
          <BrandMark />
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B4A40]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#2B1210] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D9480F] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Button on < md) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#D9480F] hover:bg-[#B23A0B] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Demander un devis
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#F3DCC4] text-[#2B1210] hover:bg-[#FDE8D3] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="md:hidden border-t border-[#F3DCC4] bg-[#FFF8F0] px-4 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 text-base font-medium text-[#2B1210] hover:bg-[#FDE8D3] rounded-full transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#F3DCC4]">
              <button
                type="button"
                onClick={handleMobileQuote}
                className="w-full py-3 px-4 text-sm font-medium text-white bg-[#D9480F] hover:bg-[#B23A0B] rounded-full transition-colors cursor-pointer"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
