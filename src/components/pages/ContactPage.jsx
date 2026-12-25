import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Merci de renseigner tous les champs.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Adresse e-mail invalide.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      aria-label="Contact"
      className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#fbfbfd] px-5 py-16 no-scrollbar sm:px-10 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE }}
        className="w-full max-w-[920px] overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-6 apple-shadow-soft sm:rounded-[32px] sm:p-10 lg:p-12"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#0071e3] uppercase">
                06 · Contact
              </p>
              <h2 className="mt-2 text-[clamp(1.75rem,4vw,2.6rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[#1d1d1f]">
                Me contacter.
              </h2>
              <p className="mt-3 text-[14px] leading-[1.58] text-[#6e6e73]">
                Une question, un échange autour de ma formation ou une opportunité de projet ?
                N’hésitez pas à m’écrire directement par e-mail.
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-[#f5f5f7] px-4 py-3 text-left transition-colors hover:bg-[#ececf0]"
                >
                  <span className="flex items-center gap-2.5 overflow-hidden">
                    <Mail className="h-4 w-4 shrink-0 text-[#0071e3]" />
                    <span className="truncate text-[13.5px] font-medium text-[#1d1d1f]">
                      {PROFILE.email}
                    </span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1d1d1f] shadow-xs">
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#34c759]" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#6e6e73]" />
                        <span>Copier</span>
                      </>
                    )}
                  </span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-black/[0.08] bg-white px-4 py-2.5 text-[13px] font-medium text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7]"
                >
                  <span>Ouvrir dans ma messagerie</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {PROFILE.socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-black/[0.06] pt-5">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-[12.5px] font-medium text-[#6e6e73] transition-colors hover:text-[#1d1d1f]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl bg-[#f5f5f7] p-6 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#34c759]/15 text-[#1b7a35]">
                    <Check className="h-6 w-6" strokeWidth={2.2} />
                  </div>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                    Message préparé.
                  </h3>
                  <p className="mt-1.5 max-w-[360px] text-[13.5px] leading-[1.55] text-[#6e6e73]">
                    Merci {form.name}. Ce formulaire fonctionne en local : vous pouvez aussi écrire
                    directement à {PROFILE.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', message: '' });
                    }}
                    className="mt-5 rounded-full border border-black/[0.12] bg-white px-5 py-2 text-[13px] font-medium text-[#1d1d1f] transition-colors hover:bg-[#ececf0]"
                  >
                    Nouveau message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-3 rounded-2xl bg-[#f5f5f7] p-5 sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      aria-label="Nom complet"
                      placeholder="Nom complet"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-[13.5px] text-[#1d1d1f] placeholder:text-[#a1a1a6] transition-all focus:border-[#0071e3] focus:outline-none focus:ring-3 focus:ring-[#0071e3]/15"
                    />
                    <input
                      type="email"
                      aria-label="Adresse e-mail"
                      placeholder="Adresse e-mail"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-[13.5px] text-[#1d1d1f] placeholder:text-[#a1a1a6] transition-all focus:border-[#0071e3] focus:outline-none focus:ring-3 focus:ring-[#0071e3]/15"
                    />
                  </div>
                  <textarea
                    rows={4}
                    aria-label="Votre message"
                    placeholder="Écrivez votre message..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-[13.5px] text-[#1d1d1f] placeholder:text-[#a1a1a6] transition-all focus:border-[#0071e3] focus:outline-none focus:ring-3 focus:ring-[#0071e3]/15"
                  />
                  {error && (
                    <p role="alert" className="text-[12.5px] font-medium text-[#d70015]">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071e3] px-5 py-3 text-[14px] font-medium text-white transition-all hover:bg-[#0077ed] active:scale-[0.99]"
                  >
                    <span>Envoyer</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
