import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, AlertCircle } from 'lucide-react';
import { AGENCY_CONTACT, SERVICES, type ServiceId } from '../data/terangaData';
import {
  formatFrenchDate,
  formatQuoteReference,
  getServiceById,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormInput,
} from '../utils/quoteValidation';

interface QuoteSectionProps {
  selectedServiceId: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
}

interface SubmittedQuote {
  reference: string;
  fullName: string;
  email: string;
  serviceTitle: string;
  eventDate: string;
  guestCount: string;
}

const STEPS = [
  {
    num: '01.',
    title: 'Réception de votre brief',
    detail: 'Accusé de réception immédiat avec référence dédiée.',
  },
  {
    num: '02.',
    title: 'Échange découverte sous 48 h',
    detail: 'Appel ou rendez-vous de 30 minutes avec un chef de projet.',
  },
  {
    num: '03.',
    title: 'Proposition chiffrée sur mesure',
    detail: 'Budget détaillé poste par poste et calendrier prévisionnel.',
  },
];

export function QuoteSection({ selectedServiceId, onServiceChange }: QuoteSectionProps) {
  const [formData, setFormData] = useState<QuoteFormInput>({
    fullName: '',
    email: '',
    phone: '',
    serviceId: selectedServiceId,
    eventDate: '',
    guestCount: '',
    message: '',
  });

  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submissionCount, setSubmissionCount] = useState(0);
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, serviceId: selectedServiceId }));
  }, [selectedServiceId]);

  const updateField = <K extends keyof QuoteFormInput>(field: K, value: QuoteFormInput[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'serviceId') {
      onServiceChange(value as ServiceId);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateQuoteForm(formData);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const nextSeq = submissionCount + 1;
    const service = getServiceById(formData.serviceId);
    const seed = nextSeq * 137 + formData.fullName.trim().length * 29;
    const reference = formatQuoteReference(formData.serviceId, seed);

    setSubmissionCount(nextSeq);
    setErrors({});
    setSubmittedQuote({
      reference,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      serviceTitle: service.title,
      eventDate: formData.eventDate,
      guestCount: formData.guestCount.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedQuote(null);
    setErrors({});
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      serviceId: selectedServiceId,
      eventDate: '',
      guestCount: '',
      message: '',
    });
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Info & 3-Step Commitment */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#B45309] mb-3">
              Demander un devis
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-semibold leading-[1.12] tracking-tight text-[#2B1210] mb-5">
              Parlons de votre prochain événement.
            </h2>
            <p className="text-base leading-[1.68] text-[#6B4A40] mb-10">
              Partagez-nous vos grandes lignes : type de réception, période envisagée et nombre
              d’invités. Notre équipe revient vers vous sous 48 heures ouvrées.
            </p>

            {/* 3-Step Commitment */}
            <div className="space-y-5 pb-9 border-b border-[#F3DCC4]">
              {STEPS.map((step) => (
                <div key={step.num} className="flex items-baseline gap-4">
                  <span className="font-serif text-lg font-semibold text-[#B45309] lining-nums tabular-nums shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#2B1210]">{step.title}</h3>
                    <p className="text-sm text-[#6B4A40] mt-0.5">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Agency Contact Coordinates */}
            <div className="pt-8 space-y-3.5 text-sm text-[#6B4A40]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D9480F] shrink-0 mt-1" aria-hidden="true" />
                <span>{AGENCY_CONTACT.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D9480F] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {AGENCY_CONTACT.phone} · {AGENCY_CONTACT.mobile}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D9480F] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="text-[#2B1210] font-medium hover:text-[#D9480F] transition-colors"
                >
                  {AGENCY_CONTACT.email}
                </a>
              </p>
              <p className="text-xs text-[#6B4A40] pt-1">{AGENCY_CONTACT.hours}</p>
            </div>
          </div>

          {/* Right Column: Interactive Validated Quote Form */}
          <div className="lg:col-span-7 bg-white border border-[#F3DCC4] rounded-3xl p-6 sm:p-10">
            {submittedQuote ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="quote-confirmation"
                className="py-6"
              >
                <div className="flex items-center gap-3 text-[#D9480F] mb-4">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold">Demande de devis enregistrée</span>
                </div>

                <h3 className="font-serif text-3xl font-semibold text-[#2B1210] mb-3">
                  Merci {submittedQuote.fullName}.
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#6B4A40] mb-8">
                  Votre dossier a bien été transmis à notre équipe. Un chef de projet vous
                  contactera à l’adresse{' '}
                  <strong className="font-semibold text-[#2B1210]">{submittedQuote.email}</strong>{' '}
                  sous 48 heures ouvrées pour planifier votre entretien découverte.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-6 border-y border-[#F3DCC4] mb-8 text-sm">
                  <div>
                    <dt className="text-xs text-[#6B4A40]">Référence de dossier</dt>
                    <dd className="font-semibold text-[#2B1210] mt-1 tabular-nums">
                      {submittedQuote.reference}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B4A40]">Type d’événement</dt>
                    <dd className="font-semibold text-[#2B1210] mt-1">
                      {submittedQuote.serviceTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B4A40]">Date souhaitée</dt>
                    <dd className="font-semibold text-[#2B1210] mt-1">
                      {formatFrenchDate(submittedQuote.eventDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B4A40]">Participants estimés</dt>
                    <dd className="font-semibold text-[#2B1210] mt-1 tabular-nums">
                      {submittedQuote.guestCount} invités
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-sm font-semibold text-[#2B1210] bg-[#FDE8D3] hover:bg-[#F3DCC4] rounded-xl transition-colors cursor-pointer"
                >
                  Envoyer une nouvelle demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-4 border-b border-[#F3DCC4]">
                  <h3 className="font-serif text-2xl font-semibold text-[#2B1210]">
                    Formulaire de demande de devis
                  </h3>
                  <p className="text-xs text-[#6B4A40] mt-1">
                    Tous les champs sont requis pour préparer une première estimation pertinente.
                  </p>
                </div>

                {hasErrors && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#FDF2F2] border border-[#E5B4B4] text-[#8A1C1C] text-sm"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Veuillez corriger les champs signalés ci-dessous avant d’envoyer votre
                      demande.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-fullname"
                      className="block text-sm font-medium text-[#2B1210] mb-1.5"
                    >
                      Nom complet
                    </label>
                    <input
                      id="quote-fullname"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Ex. Aminata Diallo"
                      value={formData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border transition-colors ${
                        errors.fullName
                          ? 'border-[#B91C1C]'
                          : 'border-[#EBCDAE] hover:border-[#C9A394] focus:border-[#D9480F]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-fullname" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-medium text-[#2B1210] mb-1.5"
                    >
                      Adresse e-mail
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Ex. nom@entreprise.sn"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border transition-colors ${
                        errors.email
                          ? 'border-[#B91C1C]'
                          : 'border-[#EBCDAE] hover:border-[#C9A394] focus:border-[#D9480F]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-medium text-[#2B1210] mb-1.5"
                    >
                      Téléphone
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Ex. +221 77 450 28 19"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border transition-colors ${
                        errors.phone
                          ? 'border-[#B91C1C]'
                          : 'border-[#EBCDAE] hover:border-[#C9A394] focus:border-[#D9480F]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-sm font-medium text-[#2B1210] mb-1.5"
                    >
                      Type d’événement
                    </label>
                    <select
                      id="quote-service"
                      name="serviceId"
                      value={formData.serviceId}
                      onChange={(e) => updateField('serviceId', e.target.value as ServiceId)}
                      aria-invalid={Boolean(errors.serviceId)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-[#EBCDAE] hover:border-[#C9A394] focus:border-[#D9480F] transition-colors"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-date"
                      className="block text-sm font-medium text-[#2B1210] mb-1.5"
                    >
                      Date souhaitée
                    </label>
                    <input
                      id="quote-date"
                      name="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => updateField('eventDate', e.target.value)}
                      aria-invalid={Boolean(errors.eventDate)}
                      aria-describedby={errors.eventDate ? 'error-date' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border transition-colors tabular-nums ${
                        errors.eventDate
                          ? 'border-[#B91C1C]'
                          : 'border-[#EBCDAE] hover:border-[#C9A394] focus:border-[#D9480F]'
                      }`}
                    />
                    {errors.eventDate && (
                      <p id="error-date" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.eventDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-guests"
                      className="block text-sm font-medium text-[#2B1210] mb-1.5"
                    >
                      Nombre d’invités estimé
                    </label>
                    <input
                      id="quote-guests"
                      name="guestCount"
                      type="number"
                      min={10}
                      max={5000}
                      placeholder="Ex. 180"
                      value={formData.guestCount}
                      onChange={(e) => updateField('guestCount', e.target.value)}
                      aria-invalid={Boolean(errors.guestCount)}
                      aria-describedby={errors.guestCount ? 'error-guests' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border transition-colors tabular-nums ${
                        errors.guestCount
                          ? 'border-[#B91C1C]'
                          : 'border-[#EBCDAE] hover:border-[#C9A394] focus:border-[#D9480F]'
                      }`}
                    />
                    {errors.guestCount && (
                      <p id="error-guests" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.guestCount}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-sm font-medium text-[#2B1210] mb-1.5"
                  >
                    Détails de votre projet
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={4}
                    placeholder="Lieu envisagé, ambiance souhaitée, besoins techniques ou logistiques..."
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border transition-colors resize-y ${
                      errors.message
                        ? 'border-[#B91C1C]'
                        : 'border-[#EBCDAE] hover:border-[#C9A394] focus:border-[#D9480F]'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6B4A40]">
                    Devis gratuit et sans engagement · Confidentialité garantie.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#D9480F] hover:bg-[#B23A0B] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Envoyer ma demande de devis
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
