import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { UI_STRINGS } from '../i18n/uiStrings';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface ContactPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const { config } = useSiteOverrides();
  const strings = UI_STRINGS[lang];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.contact, path: buildPath(lang, 'contact') },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = strings.contactPage.formErrorName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = strings.contactPage.formErrorEmail;
    }
    if (message.trim().length < 10) {
      nextErrors.message = strings.contactPage.formErrorMessage;
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="contact"
        title={strings.contactPage.seoTitle}
        description={strings.contactPage.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <p className="text-xs font-semibold text-[#D9B35E] mb-2">
            {strings.contactPage.kicker}
          </p>
          <h1 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC]">
            {strings.contactPage.title}
          </h1>
          <p className="mt-4 text-base text-[#F1EAD8]/90 max-w-2xl leading-relaxed">
            {strings.contactPage.intro}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#8A6414]">
                {strings.contactPage.directEmailLabel}
              </p>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#14263F]">
                <Mail className="w-4 h-4 text-[#8A6414] shrink-0" aria-hidden="true" />
                {config.email.startsWith('[') ? (
                  <span className="font-mono">{config.email}</span>
                ) : (
                  <a
                    href={`mailto:${config.email}`}
                    className="underline underline-offset-4 hover:text-[#8A6414]"
                  >
                    {config.email}
                  </a>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#8A6414]">
                {strings.contactPage.socialHeading}
              </p>
              <ul className="space-y-2 text-sm text-[#424B57]">
                <li>Instagram: <span className="font-mono text-xs">{config.socialLinks.instagram}</span></li>
                <li>TikTok: <span className="font-mono text-xs">{config.socialLinks.tiktok}</span></li>
                <li>YouTube: <span className="font-mono text-xs">{config.socialLinks.youtube}</span></li>
                <li>Facebook: <span className="font-mono text-xs">{config.socialLinks.facebook}</span></li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div role="status" className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#14263F] leading-relaxed">
                      {strings.contactPage.formSuccess}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 min-h-[40px] text-xs font-semibold bg-[#FAF6EC] hover:bg-[#F1EAD8] text-[#1F3A5F] border border-[#D4C8AA] rounded-lg cursor-pointer"
                  >
                    {strings.contactPage.formAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      {strings.contactPage.formName}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF6EC] border rounded-lg text-[#14263F] ${
                        errors.name ? 'border-[#B91C1C]' : 'border-[#D4C8AA]'
                      }`}
                    />
                    {errors.name && (
                      <p className="flex items-center gap-1.5 text-xs text-[#B91C1C] font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      {strings.contactPage.formEmail}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF6EC] border rounded-lg text-[#14263F] ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#D4C8AA]'
                      }`}
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1.5 text-xs text-[#B91C1C] font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      {strings.contactPage.formMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((p) => ({ ...p, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FAF6EC] border rounded-lg text-[#14263F] ${
                        errors.message ? 'border-[#B91C1C]' : 'border-[#D4C8AA]'
                      }`}
                    />
                    {errors.message && (
                      <p className="flex items-center gap-1.5 text-xs text-[#B91C1C] font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-3 min-h-[44px] text-sm font-semibold bg-[#1F3A5F] hover:bg-[#14263F] text-[#FAF6EC] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {strings.contactPage.formSubmit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
