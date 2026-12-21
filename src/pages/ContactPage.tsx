import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { CONTACT_CONTENT } from '../content/coachingContent';
import { getWhatsAppUrl, SITE_CONFIG } from '../content/siteConfig';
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

function buildWhatsAppSubmissionMessage(params: {
  fullName: string;
  email: string;
  inquiryType: string;
  message: string;
}): string {
  return [
    'NEW WEBSITE CONTACT FORM SUBMISSION',
    '',
    `Name: ${params.fullName}`,
    '',
    `Email: ${params.email}`,
    '',
    `Subject: ${params.inquiryType}`,
    '',
    'Message:',
    params.message,
    '',
    'Privacy Policy Acknowledged: Yes',
    '',
    `Submitted From: ${SITE_CONFIG.businessName}`,
  ].join('\n');
}

function openExternalLinkSafely(url: string): boolean {
  try {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    return true;
  } catch {
    return false;
  }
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
  const [savingRecord, setSavingRecord] = useState(false);
  const [emailStatus, setEmailStatus] = useState<EmailDispatchResult | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [submittedWhatsAppText, setSubmittedWhatsAppText] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [whatsAppLaunchAttempted, setWhatsAppLaunchAttempted] = useState(false);
  const submittingRef = useRef(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    } else if (trimmedName.length > 120) {
      next.fullName = 'Please keep your name under 120 characters.';
    }
    if (trimmedEmail.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!inquiryType) {
      next.inquiryType = 'Please select a type of inquiry.';
    }
    if (trimmedMessage.length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    } else if (trimmedMessage.length > 3000) {
      next.message = 'Please keep your message under 3000 characters.';
    }
    if (!privacyAccepted) {
      next.privacyAccepted =
        'Please acknowledge the Privacy Policy before submitting your message.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || submitting) return;

    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submittingRef.current = true;
    setSubmitting(true);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedInquiryType = inquiryType.trim();
    const trimmedMessage = message.trim();

    try {
      const whatsAppMessage = buildWhatsAppSubmissionMessage({
        fullName: trimmedName,
        email: trimmedEmail,
        inquiryType: trimmedInquiryType,
        message: trimmedMessage,
      });
      const whatsAppUrl = getWhatsAppUrl(whatsAppMessage);

      const mailtoSubject = encodeURIComponent(
        `Ruts to Real Website Enquiry: ${trimmedInquiryType} — ${trimmedName}`
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nInquiry Type: ${trimmedInquiryType}\n\n${trimmedMessage}`
      );

      // Launch WhatsApp synchronously inside the user submit gesture to satisfy
      // desktop/mobile browser popup restrictions.
      const launched = openExternalLinkSafely(whatsAppUrl);

      setSubmittedWhatsAppText(whatsAppMessage);
      setSubmittedWhatsAppUrl(whatsAppUrl);
      setWhatsAppLaunchAttempted(launched);
      setSubmittedMailto(
        `mailto:${SITE_CONFIG.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`
      );
      setEmailStatus(null);
      setCopiedMessage(false);
      setCopyError(false);
      setSubmitted(true);

      setFullName('');
      setEmail('');
      setInquiryType('');
      setMessage('');
      setPrivacyAccepted(false);

      // Continue persisting the enquiry in Firestore and forwarding via email route
      // without blocking the WhatsApp handoff.
      setSavingRecord(true);
      try {
        const inquiryId = await submitContactInquiry({
          fullName: trimmedName,
          email: trimmedEmail,
          inquiryType: trimmedInquiryType,
          message: trimmedMessage,
          privacyAccepted: true,
        });
        const emailResult = await sendContactEmailNotification({
          fullName: trimmedName,
          email: trimmedEmail,
          inquiryType: trimmedInquiryType,
          message: trimmedMessage,
          privacyAccepted: true,
          inquiryId,
        });
        setEmailStatus(emailResult);
        if (emailResult.recipient) {
          setSubmittedMailto(
            `mailto:${emailResult.recipient}?subject=${mailtoSubject}&body=${mailtoBody}`
          );
        }
      } catch (persistErr) {
        console.error('Background inquiry save/email failed:', persistErr);
      } finally {
        setSavingRecord(false);
      }
    } catch (err) {
      console.error('Contact inquiry submission failed:', err);
      setSubmitError(
        'We were unable to prepare your WhatsApp message right now. Please try again or reach out directly via WhatsApp or email.'
      );
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  const handleCopyWhatsAppMessage = async () => {
    if (!submittedWhatsAppText) return;
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(submittedWhatsAppText);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 3000);
    } catch {
      setCopyError(true);
    }
  };

  const resetSubmissionState = () => {
    setSubmitted(false);
    setEmailStatus(null);
    setSubmittedMailto(null);
    setSubmittedWhatsAppUrl(null);
    setSubmittedWhatsAppText(null);
    setWhatsAppLaunchAttempted(false);
    setCopiedMessage(false);
    setCopyError(false);
    setSubmitError(null);
  };

  const scrollToFormWithFreeCall = () => {
    setInquiryType('Free Discovery Call');
    resetSubmissionState();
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
                aria-live="polite"
                className="bg-[#EDE6F0] border border-[#49365F]/20 p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-start gap-3 text-[#49365F]">
                  <CheckCircle2 className="w-6 h-6 text-[#718477] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-semibold">
                      {whatsAppLaunchAttempted
                        ? 'WhatsApp is Opening with Your Message'
                        : 'Your WhatsApp Message Is Ready'}
                    </h3>
                    <p className="text-sm text-[#3D3248] leading-relaxed">
                      Your enquiry has been prepared for{' '}
                      <span className="font-semibold text-[#49365F]">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </span>
                      . Please click the <strong className="font-semibold text-[#49365F]">Send</strong>{' '}
                      button inside WhatsApp to complete delivery.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {submittedWhatsAppUrl && (
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Open WhatsApp to Send</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyWhatsAppMessage}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white border border-[#49365F]/25 text-[#49365F] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#F5F1E9] transition-colors"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-4 h-4 text-[#718477]" aria-hidden="true" />
                        <span>Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>

                {copyError && (
                  <p className="text-xs text-red-700">
                    Unable to copy automatically — please select and copy your message below.
                  </p>
                )}

                {submittedWhatsAppText && (
                  <div className="bg-white border border-[#49365F]/15 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718477]">
                      Prepared WhatsApp Message
                    </p>
                    <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm text-[#261C33] leading-relaxed">
                      {submittedWhatsAppText}
                    </pre>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-[#3D3248] bg-white border border-[#49365F]/15 px-4 py-3 leading-relaxed">
                  If WhatsApp did not open automatically, use the button above or contact us directly on{' '}
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#49365F] underline underline-offset-4 hover:text-[#718477]"
                  >
                    wa.me/{SITE_CONFIG.contact.whatsappNumber}
                  </a>{' '}
                  ({SITE_CONFIG.contact.whatsappDisplay}).
                </p>

                {!savingRecord && emailStatus?.emailDelivered && (
                  <p className="text-xs sm:text-sm text-[#3D3248] bg-white border border-[#49365F]/15 px-4 py-3">
                    A copy of your enquiry has also been sent to{' '}
                    <span className="font-semibold text-[#49365F]">{emailStatus.recipient}</span>.
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  {!emailStatus?.emailDelivered && submittedMailto && (
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#49365F]/25 bg-white text-[#49365F] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#F5F1E9] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Email {SITE_CONFIG.contact.email}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={resetSubmissionState}
                    className="px-5 py-2.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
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
