import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { CONTACT_CONTENT } from '../data/coachingContent';
import { getWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import {
  sendContactEmailNotification,
  submitContactInquiry,
  type EmailDispatchResult,
} from '../services/inquiriesService';

interface FormErrors {
  fullName?: string;
  email?: string;
  inquiryType?: string;
  message?: string;
  privacyAccepted?: string;
}

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [emailStatus, setEmailStatus] = useState<EmailDispatchResult | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!inquiryType) {
      next.inquiryType = 'Please select a type of inquiry.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    if (!privacyAccepted) {
      next.privacyAccepted =
        'Please acknowledge the Privacy Policy before submitting your message.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const inquiryId = await submitContactInquiry({
        fullName,
        email,
        inquiryType,
        message,
        privacyAccepted,
      });
      const emailResult = await sendContactEmailNotification({
        fullName,
        email,
        inquiryType,
        message,
        privacyAccepted,
        inquiryId,
      });

      const mailtoSubject = encodeURIComponent(
        `Ruts to Real Website Enquiry: ${inquiryType} — ${fullName.trim()}`
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${fullName.trim()}\nEmail: ${email.trim()}\nInquiry Type: ${inquiryType}\n\n${message.trim()}`
      );
      setSubmittedMailto(
        `mailto:${emailResult.recipient || SITE_CONFIG.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`
      );
      setEmailStatus(emailResult);
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setInquiryType('');
      setMessage('');
      setPrivacyAccepted(false);
    } catch (err) {
      console.error('Contact inquiry submission failed:', err);
      setSubmitError(
        'We were unable to send your message right now. Please try again or reach out directly via email or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToFormWithFreeCall = () => {
    setInquiryType('Free Discovery Call');
    setSubmitted(false);
    const el = document.getElementById('contact-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <SeoHead
        title="Contact Us | Ruts to Real"
        description="Connect with Ruts to Real to book a free Discovery Call, ask a question, or enquire about coaching services."
        path="/contact"
      />

      {/* Hero Section */}
      <section className="relative bg-[#342546] py-20 lg:py-26 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.media.contactHero}
            alt="Supportive relationship and personal growth setting"
            priority
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#261C33]/85" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0]">
            {CONTACT_CONTENT.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white">
            {CONTACT_CONTENT.heading}
          </h1>
          <p className="font-serif italic text-2xl text-[#EDE6F0]">
            {CONTACT_CONTENT.supportingHeading}
          </p>
        </div>
      </section>

      {/* Main Content & Contact Form */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Intro & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 text-base text-[#261C33] leading-relaxed">
              {CONTACT_CONTENT.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="bg-white border border-[#49365F]/12 p-7 space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#49365F]">
                {CONTACT_CONTENT.listenSection.heading}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-[#3D3248] leading-relaxed">
                {CONTACT_CONTENT.listenSection.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="pt-3 border-t border-[#49365F]/12 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718477]">
                  Get in Touch
                </h3>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-3 p-3 bg-[#F5F1E9] hover:bg-[#EDE6F0] transition-colors text-sm font-medium text-[#49365F]"
                >
                  <Mail className="w-5 h-5 text-[#718477] shrink-0" aria-hidden="true" />
                  <span>Email: {SITE_CONFIG.contact.email}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-[#F5F1E9] hover:bg-[#EDE6F0] transition-colors text-sm font-medium text-[#49365F]"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                </a>
              </div>

              <p className="text-xs text-[#554864]">
                {CONTACT_CONTENT.listenSection.responseNote}
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div
            id="contact-form"
            className="scroll-mt-24 lg:col-span-7 bg-white border border-[#49365F]/12 p-8 sm:p-10"
          >
            <div className="space-y-2 mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
                {CONTACT_CONTENT.form.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#3D3248] leading-relaxed">
                {CONTACT_CONTENT.form.subtitle}
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                className="bg-[#EDE6F0] border border-[#49365F]/20 p-8 space-y-4"
              >
                <div className="flex items-center gap-3 text-[#49365F]">
                  <CheckCircle2 className="w-6 h-6 text-[#718477] shrink-0" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-semibold">
                    {CONTACT_CONTENT.form.confirmationTitle}
                  </h3>
                </div>
                <p className="text-base text-[#261C33] leading-relaxed">
                  {CONTACT_CONTENT.form.confirmationBody}
                </p>
                {emailStatus?.emailDelivered ? (
                  <p className="text-sm text-[#3D3248] bg-white border border-[#49365F]/15 px-4 py-3">
                    Your enquiry has been sent to{' '}
                    <span className="font-semibold text-[#49365F]">{emailStatus.recipient}</span>.
                  </p>
                ) : (
                  <p className="text-sm text-[#3D3248] bg-white border border-[#49365F]/15 px-4 py-3">
                    Your enquiry has been saved securely for{' '}
                    <span className="font-semibold text-[#49365F]">
                      {emailStatus?.recipient || SITE_CONFIG.contact.email}
                    </span>
                    . Automated email forwarding is not yet enabled on the server, so you can also open your email app below to send a copy directly.
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  {!emailStatus?.emailDelivered && submittedMailto && (
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Email {SITE_CONFIG.contact.email}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEmailStatus(null);
                      setSubmittedMailto(null);
                    }}
                    className="px-5 py-2.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {submitError && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 p-4 text-sm text-red-900 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-semibold text-[#49365F] mb-2"
                  >
                    Full Name <span className="text-[#718477]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#49365F]/20 text-sm text-[#261C33] focus:border-[#49365F] focus:bg-white transition-colors"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-700 mt-1.5">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#49365F] mb-2"
                  >
                    Email Address <span className="text-[#718477]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#49365F]/20 text-sm text-[#261C33] focus:border-[#49365F] focus:bg-white transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1.5">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-inquiryType"
                    className="block text-sm font-semibold text-[#49365F] mb-2"
                  >
                    Type of Inquiry <span className="text-[#718477]">*</span>
                  </label>
                  <select
                    id="contact-inquiryType"
                    required
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#49365F]/20 text-sm text-[#261C33] focus:border-[#49365F] focus:bg-white transition-colors"
                  >
                    <option value="">Select an inquiry type</option>
                    {CONTACT_CONTENT.form.inquiryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.inquiryType && (
                    <p className="text-xs text-red-700 mt-1.5">{errors.inquiryType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#49365F] mb-2"
                  >
                    Your Message <span className="text-[#718477]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly share your question or the type of support you're exploring."
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#49365F]/20 text-sm text-[#261C33] focus:border-[#49365F] focus:bg-white transition-colors"
                  />
                  <p className="text-xs text-[#554864] mt-1.5">
                    {CONTACT_CONTENT.form.sensitiveInfoNote}
                  </p>
                  {errors.message && (
                    <p className="text-xs text-red-700 mt-1.5">{errors.message}</p>
                  )}
                </div>

                <div className="bg-[#EDE6F0]/60 border border-[#49365F]/12 p-4 space-y-3">
                  <p className="text-xs text-[#3D3248] leading-relaxed">
                    {CONTACT_CONTENT.form.privacyIntro}
                  </p>
                  <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-[#261C33]">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#49365F] shrink-0"
                    />
                    <span>
                      {CONTACT_CONTENT.form.privacyCheckboxPrefix}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-[#49365F] underline underline-offset-4 hover:text-[#718477]"
                      >
                        {CONTACT_CONTENT.form.privacyCheckboxLinkLabel}
                      </Link>
                      {CONTACT_CONTENT.form.privacyCheckboxSuffix}
                    </span>
                  </label>
                  {errors.privacyAccepted && (
                    <p className="text-xs text-red-700">{errors.privacyAccepted}</p>
                  )}
                </div>

                <div className="space-y-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-4 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}
                  </button>
                  <p className="text-xs text-[#554864]">
                    {CONTACT_CONTENT.form.discretionNote}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Discovery Call vs Paid Clarity Session Bottom Cards */}
      <section className="bg-white py-20 border-t border-[#49365F]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#F5F1E9] border border-[#49365F]/12 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718477]">
                Prefer to Start with a Conversation?
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#49365F]">
                {CONTACT_CONTENT.discoveryCard.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#3D3248] leading-relaxed">
                {CONTACT_CONTENT.discoveryCard.intro}
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={scrollToFormWithFreeCall}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
              >
                <span>{CONTACT_CONTENT.discoveryCard.buttonLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-[#554864]">
                {CONTACT_CONTENT.discoveryCard.note}
              </p>
            </div>
          </div>

          <div className="bg-[#EDE6F0] border border-[#49365F]/15 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#49365F]">
                Paid One-on-One Coaching Session
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#49365F]">
                {CONTACT_CONTENT.clarityCard.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#3D3248] leading-relaxed">
                {CONTACT_CONTENT.clarityCard.intro}
              </p>
            </div>
            <div className="space-y-2">
              <a
                href={getWhatsAppUrl(SITE_CONFIG.contact.whatsappClarityMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_CONTENT.clarityCard.buttonLabel}</span>
              </a>
              <p className="text-xs text-[#554864]">
                {CONTACT_CONTENT.clarityCard.note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
