import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo } from '../data';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [comicFont, setComicFont] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem('portfolio_font') === 'comic'
  );

  const toggleComicFont = () => {
    const next = !comicFont;
    setComicFont(next);
    if (next) {
      document.documentElement.dataset.font = 'comic';
      localStorage.setItem('portfolio_font', 'comic');
    } else {
      delete document.documentElement.dataset.font;
      localStorage.removeItem('portfolio_font');
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.email || !formState.message) return;
    setFormSubmitted(true);
    const subject = encodeURIComponent(`Portfolio inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `${formState.message}\n\nFrom: ${formState.name} (${formState.email})`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-6xl border-t border-[#eef0f5]/[0.08] px-6 pb-12 pt-20"
    >
      <div className="mb-12 max-w-2xl">
        <div className="font-mono text-[12px] text-[#7a8296]">
          <span className="text-[#38bdf8]">07</span> · Contact
        </div>
        <h2 className="mt-2 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
          Get in touch
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#a3a9b8]">
          Open to full-stack engineering roles, real-time tooling collaborations, and technical discussions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="space-y-4 rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 lg:col-span-5">
          <div>
            <h3 className="text-[16px] font-medium text-[#eef0f5]">Direct channels</h3>
            <p className="mt-1 text-[13px] text-[#7a8296]">
              Email directly or inspect open-source code and engineering history.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[#eef0f5]/[0.08] bg-[#07080d] p-3">
            <div className="min-w-0">
              <div className="text-[12px] text-[#7a8296]">Email</div>
              <div className="truncate font-mono text-[13px] text-[#eef0f5]">
                {personalInfo.email}
              </div>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="ease-unslop inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[6px] border border-[#eef0f5]/[0.08] bg-[#1a1e28] px-3 font-mono text-[12px] text-[#eef0f5] transition-colors duration-150 hover:border-[#38bdf8]/40 active:scale-[0.98]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#4cc38a]" strokeWidth={1.5} />
              ) : (
                <Copy className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="divide-y divide-[#eef0f5]/[0.06] overflow-hidden rounded-[10px] border border-[#eef0f5]/[0.08] bg-[#07080d]">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ease-unslop flex h-11 items-center justify-between px-4 text-[14px] text-[#a3a9b8] transition-colors duration-150 hover:text-[#38bdf8]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ease-unslop flex h-11 items-center justify-between px-4 text-[14px] text-[#a3a9b8] transition-colors duration-150 hover:text-[#38bdf8]"
            >
              <span className="inline-flex items-center gap-2">
                <GithubIcon className="h-4 w-4 text-[#7a8296]" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Message Form */}
        <div className="rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 lg:col-span-7">
          {formSubmitted ? (
            <div className="space-y-2 py-8 text-center">
              <Check className="mx-auto h-5 w-5 text-[#4cc38a]" strokeWidth={1.5} />
              <div className="text-[16px] font-medium text-[#eef0f5]">
                Email client opened
              </div>
              <p className="text-[13px] text-[#a3a9b8]">
                Your message draft is ready for delivery to {personalInfo.email}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[13px] text-[#a3a9b8]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your name"
                    className="h-10 w-full rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#07080d] px-3 text-[14px] text-[#eef0f5] placeholder-[#7a8296] focus:border-[#38bdf8]/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[13px] text-[#a3a9b8]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="h-10 w-full rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#07080d] px-3 text-[14px] text-[#eef0f5] placeholder-[#7a8296] focus:border-[#38bdf8]/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[13px] text-[#a3a9b8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Project context or inquiry details"
                  className="w-full resize-none rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#07080d] p-3 text-[14px] text-[#eef0f5] placeholder-[#7a8296] focus:border-[#38bdf8]/50 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="ease-unslop inline-flex h-10 items-center rounded-[8px] bg-[#eef0f5] px-5 text-[14px] font-medium text-[#07080d] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef0f5]/[0.08] pt-6 text-[13px] text-[#7a8296]">
        <span className="font-comic text-[14px] text-[#a3a9b8]">
          {personalInfo.name} · {new Date().getFullYear()}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleComicFont}
            className={`ease-unslop inline-flex h-8 items-center rounded-[6px] border px-3 font-comic text-[12px] transition-colors duration-150 ${
              comicFont
                ? 'border-[#38bdf8]/50 bg-[#1a1e28] text-[#38bdf8]'
                : 'border-[#eef0f5]/[0.08] bg-[#11141c] text-[#a3a9b8] hover:text-[#eef0f5]'
            }`}
            aria-pressed={comicFont}
          >
            {comicFont ? 'Comic Sans: On' : 'Comic Sans mode'}
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="ease-unslop inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[#eef0f5]/[0.08] bg-[#11141c] px-3 font-mono text-[12px] text-[#a3a9b8] transition-colors duration-150 hover:text-[#eef0f5]"
            aria-label="Scroll to top"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
