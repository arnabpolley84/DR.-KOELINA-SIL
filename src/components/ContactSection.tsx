import type {FormEvent} from 'react';
import {useState} from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Info,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import {CENTRE_INFO} from '../data/centreData';
import {Reveal} from './Reveal';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (!digits || digits.length < 10) {
      next.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    if (
      !data.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    ) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please include a brief enquiry message (10+ characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setCopied(false);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedDraft({...values});
    } else {
      setValidatedDraft(null);
    }
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft) return;
    const text = `Enquiry for ${CENTRE_INFO.doctorName} – ${CENTRE_INFO.centreName}\nName: ${validatedDraft.name}\nPhone: ${validatedDraft.phone}\nEmail: ${validatedDraft.email}\nMessage: ${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
    if (validatedDraft) {
      setValidatedDraft(null);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-32 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[680px] mb-12 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0067F4] mb-3">
            Contact &amp; Location
          </p>
          <h2
            id="contact-heading"
            className="font-display font-bold text-[#161C29] tracking-[-0.025em] leading-[1.14]"
            style={{fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)'}}
          >
            Visit Our Centre
          </h2>
          <p className="mt-3 text-[15.5px] text-[#4D586B] leading-relaxed">
            {CENTRE_INFO.openingNote}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Structured Centre Card + Google Maps Embed */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="rounded-lg border border-[#E4E9F2] bg-[#F8FAFD] p-6 sm:p-8">
              <div className="pb-5 border-b border-[#E4E9F2]">
                <h3 className="font-display text-xl font-bold text-[#161C29]">
                  {CENTRE_INFO.doctorName}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#3B465B]">
                  {CENTRE_INFO.centreName}
                </p>
                <p className="mt-1 font-bengali text-sm text-[#0067F4]">
                  {CENTRE_INFO.bengaliName}
                </p>
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#0067F4] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#161C29]">Address</p>
                    <p className="mt-1 text-[#4D586B] leading-relaxed">
                      {CENTRE_INFO.address}
                    </p>
                    <p className="mt-1 text-xs text-[#6C778A] tabular-nums">
                      Google Plus Code: {CENTRE_INFO.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#0067F4] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#161C29]">Phone</p>
                    <a
                      href={CENTRE_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-bold text-[#0067F4] hover:text-[#0050C2] transition-colors tabular-nums"
                    >
                      {CENTRE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#0067F4] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#161C29]">
                      Listed Opening Information
                    </p>
                    <p className="mt-1 text-[#161C29] font-medium">
                      {CENTRE_INFO.listedOpening}
                    </p>
                    <p className="mt-1 text-xs text-[#6C778A] leading-relaxed">
                      {CENTRE_INFO.openingNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#E4E9F2] flex flex-wrap gap-3">
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0067F4] text-white text-sm font-semibold hover:bg-[#0050C2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call the Centre</span>
                </a>
                <a
                  href={CENTRE_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#D4DCE8] bg-white text-[#161C29] text-sm font-semibold hover:border-[#0067F4] hover:text-[#0067F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-lg overflow-hidden border border-[#E4E9F2] bg-[#EEF3FA] aspect-[16/10]">
              <iframe
                title="Google Map location for Dr. Koelina Sil – Liver Care & Internal Medicine & Wellness Centre"
                src={CENTRE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </Reveal>

          {/* Right Column: Validated Consultation Enquiry Form */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="rounded-lg border border-[#E4E9F2] bg-white p-6 sm:p-8 lg:p-9 shadow-[0_24px_54px_-38px_rgba(14,21,37,0.2)]">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#161C29] tracking-[-0.015em]">
                Consultation Enquiry Form
              </h3>
              <p className="mt-2 text-sm text-[#4D586B] leading-relaxed">
                Prepare your consultation enquiry below. For confirmed timings
                and direct assistance, please call{' '}
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="font-semibold text-[#0067F4] hover:underline tabular-nums"
                >
                  {CENTRE_INFO.phoneDisplay}
                </a>
                .
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-semibold text-[#161C29] mb-1.5"
                  >
                    Patient Name <span className="text-[#C81E1E]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 rounded-md border text-sm text-[#161C29] placeholder:text-[#8A94A6] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0067F4]/30 focus:border-[#0067F4] ${
                      errors.name ? 'border-[#C81E1E]' : 'border-[#D4DCE8]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C81E1E]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#161C29] mb-1.5"
                    >
                      Phone Number <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="e.g. 98310 00000"
                      className={`w-full px-4 py-3 rounded-md border text-sm text-[#161C29] placeholder:text-[#8A94A6] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0067F4]/30 focus:border-[#0067F4] ${
                        errors.phone ? 'border-[#C81E1E]' : 'border-[#D4DCE8]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C81E1E]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-sm font-semibold text-[#161C29] mb-1.5"
                    >
                      Email Address <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-md border text-sm text-[#161C29] placeholder:text-[#8A94A6] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0067F4]/30 focus:border-[#0067F4] ${
                        errors.email ? 'border-[#C81E1E]' : 'border-[#D4DCE8]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C81E1E]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#161C29] mb-1.5"
                  >
                    Message <span className="text-[#C81E1E]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    placeholder="Share your consultation enquiry or preferred timing to ask about..."
                    className={`w-full px-4 py-3 rounded-md border text-sm text-[#161C29] placeholder:text-[#8A94A6] bg-white transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-[#0067F4]/30 focus:border-[#0067F4] ${
                      errors.message ? 'border-[#C81E1E]' : 'border-[#D4DCE8]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C81E1E]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0E1525] text-white text-sm font-semibold hover:bg-[#0067F4] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
                >
                  <span>Submit Enquiry</span>
                </button>

                <p className="text-xs text-[#6C778A] leading-relaxed">
                  Online form delivery is not connected to a live messaging
                  service yet. Validating this form prepares your enquiry so you
                  can contact the centre directly by telephone.
                </p>

                {validatedDraft && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-md border border-[#B9D5FF] bg-[#EEF5FF] p-5 text-sm text-[#161C29]"
                  >
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-[#0067F4] shrink-0 mt-0.5" />
                      <div className="space-y-2.5 flex-1">
                        <p className="font-semibold text-[#0E1525]">
                          Enquiry prepared — not yet delivered online
                        </p>
                        <p className="text-xs sm:text-[13px] text-[#3B465B] leading-relaxed">
                          Your details passed validation, but this website is
                          not connected to a live backend or clinic inbox yet. To
                          reach {CENTRE_INFO.doctorName}&apos;s centre directly,
                          please call{' '}
                          <span className="font-semibold tabular-nums">
                            {CENTRE_INFO.phoneDisplay}
                          </span>
                          .
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <a
                            href={CENTRE_INFO.phoneHref}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0067F4] text-white text-xs font-semibold hover:bg-[#0050C2] transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call {CENTRE_INFO.phoneDisplay}</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white border border-[#C7D9F6] text-[#161C29] text-xs font-semibold hover:border-[#0067F4] transition-colors"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#0067F4]" />
                                <span>Details Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Enquiry Details</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
