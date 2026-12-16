import { SERVICES, type ServiceId, type ServiceOffer } from '../data/terangaData';

export interface QuoteFormInput {
  fullName: string;
  email: string;
  phone: string;
  serviceId: ServiceId;
  eventDate: string;
  guestCount: string;
  message: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormInput, string>>;

export interface QuoteValidationResult {
  valid: boolean;
  errors: QuoteFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s().-]/g, '').trim();
}

export function isValidPhone(raw: string): boolean {
  const cleaned = normalizePhone(raw);
  if (!/^\+?\d+$/.test(cleaned)) {
    return false;
  }
  const digits = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;
  return digits.length >= 8 && digits.length <= 15;
}

export function getServiceById(id: ServiceId): ServiceOffer {
  const found = SERVICES.find((service) => service.id === id);
  return found ?? SERVICES[0];
}

export function validateQuoteForm(
  input: QuoteFormInput,
  todayIso: string = new Date().toISOString().slice(0, 10)
): QuoteValidationResult {
  const errors: QuoteFormErrors = {};

  const fullName = input.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = 'Veuillez indiquer votre nom complet (au moins 2 caractères).';
  }

  const email = input.email.trim();
  if (!email) {
    errors.email = 'Veuillez saisir votre adresse e-mail.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Le format de l’adresse e-mail semble invalide.';
  }

  const phone = input.phone.trim();
  if (!phone) {
    errors.phone = 'Veuillez indiquer un numéro de téléphone joignable.';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Indiquez un numéro valide (ex. +221 77 450 28 19).';
  }

  if (!SERVICES.some((s) => s.id === input.serviceId)) {
    errors.serviceId = 'Veuillez sélectionner un type d’événement.';
  }

  if (!input.eventDate) {
    errors.eventDate = 'Veuillez choisir une date souhaitée ou approximative.';
  } else if (input.eventDate < todayIso) {
    errors.eventDate = 'La date de l’événement doit être égale ou postérieure à aujourd’hui.';
  }

  const guests = Number(input.guestCount);
  if (!input.guestCount.trim() || !Number.isInteger(guests) || guests < 10 || guests > 5000) {
    errors.guestCount = 'Indiquez un nombre estimé entre 10 et 5 000 participants.';
  }

  const message = input.message.trim();
  if (message.length < 15) {
    errors.message = 'Décrivez brièvement votre projet (lieu envisagé, ambiance, besoins — min. 15 caractères).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatQuoteReference(serviceId: ServiceId, sequenceSeed: number): string {
  const prefixes: Record<ServiceId, string> = {
    mariages: 'MAR',
    ceremonies: 'CER',
    conferences: 'CNF',
    professionnels: 'PRO',
  };
  const safeNum = Math.abs(Math.floor(sequenceSeed)) % 9000 + 1000;
  return `TE-${prefixes[serviceId]}-${safeNum}`;
}

const FRENCH_MONTHS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

export function formatFrenchDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    return isoDate;
  }
  const dayLabel = day === 1 ? '1er' : String(day);
  return `${dayLabel} ${FRENCH_MONTHS[monthIndex]} ${year}`;
}
