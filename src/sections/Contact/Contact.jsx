import React, { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Check, Copy, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../components/common/Icons';
import { personalInfo } from '../../data/personal';
import { sendContactMessage } from '../../lib/contactApi';
import { CONTACT_FIELD_LIMITS, validateContactForm } from '../../utils/contactValidation';
import { CONTACT_COOLDOWN_MS, COPIED_TIMEOUT_MS, FORM_SUCCESS_TIMEOUT_MS } from '../../utils/constants';
import Container from '../../components/layout/Container';
import SectionWrapper from '../../components/layout/SectionWrapper';
import SectionHeading from '../../components/common/SectionHeading';

const COOLDOWN_STORAGE_KEY = 'portfolio-contact-cooldown-until';

export default function Contact() {
  const [emailUser, emailDomain] = personalInfo.email.split('@');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [copyStatus, setCopyStatus] = useState('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [formReady, setFormReady] = useState(false);
  const sendingRef = useRef(false);
  const timerRefs = useRef({});

  useEffect(() => {
    const timers = timerRefs.current;
    try {
      const remaining = Math.min(CONTACT_COOLDOWN_MS, Number(localStorage.getItem(COOLDOWN_STORAGE_KEY)) - Date.now());
      if (remaining > 0) {
        setCooldown(true);
        timers.cooldown = setTimeout(() => setCooldown(false), remaining);
      }
    } catch {
      // The server still rate-limits requests when browser storage is unavailable.
    }
    setFormReady(true);
    return () => Object.values(timers).forEach(clearTimeout);
  }, []);

  const schedule = (name, callback, delay) => {
    clearTimeout(timerRefs.current[name]);
    timerRefs.current[name] = setTimeout(callback, delay);
  };

  const handleCopyEmail = async () => {
    if (copyStatus === 'copying') return;
    clearTimeout(timerRefs.current.copy);
    setCopyStatus('copying');

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(personalInfo.email);
      setCopyStatus('success');
      schedule('copy', () => setCopyStatus('idle'), COPIED_TIMEOUT_MS);
    } catch {
      setCopyStatus('error');
    }
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setFieldErrors((previous) => ({ ...previous, [name]: undefined }));
    setSubmitError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formReady || sendingRef.current || cooldown) return;

    const { data, errors } = validateContactForm(formData);
    setFieldErrors(errors);
    setSubmitError('');

    const firstInvalidField = Object.keys(errors)[0];
    if (firstInvalidField) {
      event.currentTarget.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    const website = event.currentTarget.elements.namedItem('website')?.value ?? '';
    sendingRef.current = true;
    setIsSubmitting(true);

    try {
      await sendContactMessage(data, website);
      setIsSubmitted(true);
      setCooldown(true);
      try {
        localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now() + CONTACT_COOLDOWN_MS));
      } catch {
        // The in-memory cooldown still applies for this visit.
      }
      setFormData({ name: '', email: '', subject: '', message: '' });

      schedule('cooldown', () => setCooldown(false), CONTACT_COOLDOWN_MS);
      schedule('success', () => setIsSubmitted(false), FORM_SUCCESS_TIMEOUT_MS);
    } catch (error) {
      setSubmitError(
        error?.status === 429
          ? 'Too many messages. Please wait a few minutes before trying again.'
          : 'Could not send your message. Please try again or use the direct email address.'
      );
    } finally {
      sendingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    required: true,
    maxLength: CONTACT_FIELD_LIMITS[name],
    disabled: !formReady || isSubmitting,
    value: formData[name],
    onChange: handleFieldChange,
    'aria-invalid': fieldErrors[name] ? true : undefined,
    'aria-describedby': fieldErrors[name] ? `contact-${name}-error` : undefined,
  });

  const fieldError = (name) => fieldErrors[name] && (
    <p id={`contact-${name}-error`} className="text-xs text-red-300" role="alert">
      {fieldErrors[name]}
    </p>
  );

  return (
    <SectionWrapper id="contact">
      <Container>

        {/* Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">

          {/* Left Column: Direct Invitation & Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="Let's build something useful."
              description="If you are looking for a developer who enjoys working across frontend, backend, APIs, databases, and full-stack applications, let's connect."
            />

            {/* Quick Contact & Info Cards */}
            <div className="space-y-2 sm:space-y-2.5">
              {/* Email Card with Copy Action */}
              <div className="p-2.5 sm:p-3.5 rounded-xl bg-theme-card border border-theme-border flex items-center justify-between group hover:border-white/[0.18] transition-all duration-180">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-terracotta-500/10 border border-terracotta-500/20 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-terracotta-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 block uppercase">DIRECT EMAIL</span>
                    <a href={`mailto:${personalInfo.email}`} className="text-xs sm:text-sm font-mono text-white font-medium hover:text-terracotta-400 transition-colors [overflow-wrap:anywhere] block">
                      {emailUser}@<wbr />{emailDomain}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="grid h-10 w-10 place-items-center rounded-lg bg-[#080c12] hover:bg-surface-hover text-slate-300 hover:text-white border border-theme-border hover:border-terracotta-500/40 transition-all cursor-pointer shrink-0 ml-2"
                  title="Copy email address"
                  aria-label={copyStatus === 'success' ? 'Email copied' : 'Copy email address'}
                  disabled={copyStatus === 'copying'}
                  type="button"
                >
                  {copyStatus === 'success' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p role="status" className={`text-xs font-sans empty:hidden ${copyStatus === 'error' ? 'text-red-300' : 'text-emerald-400'}`}>
                {copyStatus === 'success' ? 'Email address copied.' : copyStatus === 'error' ? 'Could not copy. You can use the email link instead.' : ''}
              </p>

              {/* Location Card */}
              <div className="p-2.5 sm:p-3.5 rounded-xl bg-theme-card border border-theme-border flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#080c12] border border-theme-border flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-terracotta-400" />
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 block uppercase">LOCATION</span>
                  <span className="text-xs sm:text-sm font-sans text-white font-medium">
                    {personalInfo.location}
                  </span>
                </div>
              </div>

              {/* Resume Card */}
              <div className="p-2.5 sm:p-3.5 rounded-xl bg-theme-card border border-theme-border flex items-center justify-between">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#080c12] border border-theme-border flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-terracotta-400" />
                  </div>
                  <div>
                    <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 block uppercase">RESUME</span>
                    <span className="text-xs sm:text-sm font-sans text-white font-medium [overflow-wrap:anywhere]">
                      {personalInfo.downloadResumeName}
                    </span>
                  </div>
                </div>

                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.downloadResumeName}
                  className="flex min-h-10 items-center px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-200 hover:text-white btn-outline shrink-0 ml-2"
                >
                  Download
                </a>
              </div>
            </div>

            {/* Direct Social Buttons */}
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 pt-0.5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex min-h-11 items-center justify-center gap-1 px-1.5 sm:gap-1.5 sm:px-3 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-[#0B1018] text-xs font-mono font-semibold btn-interactive shadow-sm"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>Email</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center justify-center gap-1 px-1 sm:gap-1.5 sm:px-3 py-2 rounded-xl bg-theme-card hover:bg-surface-hover border border-theme-border hover:border-terracotta-500/40 text-xs font-mono text-slate-200 hover:text-white btn-interactive"
              >
                <LinkedinIcon className="w-3.5 h-3.5 shrink-0" />
                <span>LinkedIn</span>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center justify-center gap-1 px-1.5 sm:gap-1.5 sm:px-3 py-2 rounded-xl bg-theme-card hover:bg-surface-hover border border-theme-border hover:border-terracotta-500/40 text-xs font-mono text-slate-200 hover:text-white btn-interactive"
              >
                <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                <span>GitHub</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-4 sm:p-7 rounded-2xl bg-theme-card border border-theme-border shadow-sm relative">

              {isSubmitted ? (
                <div role="status" className="py-8 sm:py-10 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-sans">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-sm">
                    Thank you for reaching out. I will get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="space-y-3 sm:space-y-3.5">
                  <div hidden aria-hidden="true">
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">

                    {/* Your Name */}
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="block text-[11px] font-mono text-slate-300 font-medium">
                        YOUR NAME <span className="text-terracotta-400">*</span>
                      </label>
                      <input
                        type="text"
                        {...fieldProps('name')}
                        autoComplete="name"
                        placeholder="Alex Henderson"
                        className="w-full px-3 py-2 sm:py-2.5 rounded-xl bg-[#080c12] border border-theme-border text-base sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500 transition-all font-sans"
                      />
                      {fieldError('name')}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="block text-[11px] font-mono text-slate-300 font-medium">
                        EMAIL ADDRESS <span className="text-terracotta-400">*</span>
                      </label>
                      <input
                        type="email"
                        {...fieldProps('email')}
                        autoComplete="email"
                        placeholder="alex@company.com"
                        className="w-full px-3 py-2 sm:py-2.5 rounded-xl bg-[#080c12] border border-theme-border text-base sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500 transition-all font-sans"
                      />
                      {fieldError('email')}
                    </div>

                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="contact-subject" className="block text-[11px] font-mono text-slate-300 font-medium">
                      SUBJECT <span className="text-terracotta-400">*</span>
                    </label>
                    <input
                      type="text"
                      {...fieldProps('subject')}
                      placeholder="Discussing a potential web development opportunity..."
                      className="w-full px-3 py-2 sm:py-2.5 rounded-xl bg-[#080c12] border border-theme-border text-base sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500 transition-all font-sans"
                    />
                    {fieldError('subject')}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="block text-[11px] font-mono text-slate-300 font-medium">
                      MESSAGE <span className="text-terracotta-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      {...fieldProps('message')}
                      placeholder="Hi Saad, I came across your portfolio and I'm interested in discussing an opportunity..."
                      className="w-full px-3 py-2 sm:py-2.5 rounded-xl bg-[#080c12] border border-theme-border text-base sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500 transition-all font-sans resize-none"
                    />
                    {fieldError('message')}
                  </div>

                  {submitError && (
                    <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs sm:text-sm text-red-200">
                      {submitError}
                    </p>
                  )}
                  {cooldown && (
                    <p role="status" className="text-xs text-slate-300">
                      Please wait for the 5-minute cooldown before sending another message.
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!formReady || isSubmitting || cooldown}
                    className="w-full py-2.5 sm:py-3 px-5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 disabled:opacity-50 text-[#0B1018] text-xs font-mono font-bold tracking-wider uppercase btn-interactive shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>SENDING MESSAGE...</span>
                    ) : cooldown ? (
                      <span>PLEASE WAIT...</span>
                    ) : (
                      <span>Send Message →</span>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </Container>
    </SectionWrapper>
  );
}
