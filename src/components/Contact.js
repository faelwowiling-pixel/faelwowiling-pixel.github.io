// Elevated Contact Section with Radial Glow Frame & Brand-Tinted Social Cards

window.ContactSection = (() => {
  const html = htm.bind(React.createElement);
  const { useState } = React;
  const { LucideIcon, SocialBrandIcon } = window.PortfolioIcons;

  const SOCIAL_STYLES = {
    instagram:
      'group-hover:bg-gradient-to-br group-hover:from-pink-500 group-hover:to-violet-500 group-hover:border-pink-400/50',
    tiktok:
      'group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-rose-500 group-hover:border-cyan-400/50',
    github:
      'group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-indigo-600 group-hover:border-blue-400/50',
  };

  return function ContactSection({ contact }) {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
      try {
        await navigator.clipboard.writeText(contact.emailPlaceholder);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      } catch (_err) {
        const input = document.createElement('input');
        input.value = contact.emailPlaceholder;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    };

    return html`
      <section id="contact" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="reveal relative rounded-[2.25rem] p-[1.5px] animated-gradient-border shadow-[0_28px_80px_-24px_rgba(2,6,23,0.95)]">
            <div className="relative rounded-[calc(2.25rem-1.5px)] bg-gradient-to-br from-[#0F182F] via-[#0C1427] to-[#0A1020] p-7 sm:p-12 overflow-hidden">
              <!-- Ambient Mesh Glows -->
              <div
                className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-blue-600/22 blur-[110px]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-violet-600/18 blur-[110px]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-20"
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <!-- Left Headline & Email CTA -->
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold uppercase tracking-widest text-blue-400">
                    <${LucideIcon} name="Send" size=${14} />
                    <span>Get In Touch</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gradient-hero tracking-[-0.03em] leading-[1.12]">
                    ${contact.headline}
                  </h2>

                  <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed max-w-lg">
                    ${contact.subheadline}
                  </p>

                  <!-- Email Action Group -->
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href=${`mailto:${contact.emailPlaceholder}`}
                      className="btn-electric inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-white font-semibold text-sm sm:text-base"
                    >
                      <${LucideIcon} name="Mail" size=${18} />
                      <span>Send Email</span>
                    </a>

                    <button
                      type="button"
                      onClick=${handleCopyEmail}
                      className="glass-pill inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl hover:border-blue-400/45 text-slate-200 text-sm font-mono transition-all hover:-translate-y-0.5"
                      title="Copy email address"
                    >
                      <${LucideIcon}
                        name=${copied ? 'Check' : 'Copy'}
                        size=${16}
                        className=${copied ? 'text-emerald-400' : 'text-blue-400'}
                      />
                      <span>${copied ? 'Copied!' : contact.emailPlaceholder}</span>
                    </button>
                  </div>
                </div>

                <!-- Right Social Links Bento -->
                <div className="lg:col-span-6 grid grid-cols-1 gap-4">
                  ${contact.socials.map(
                    (social) => html`
                      <a
                        key=${social.name}
                        href=${social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bento-card rounded-2xl p-5 flex items-center justify-between gap-4 overflow-hidden"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div
                            className=${`w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-blue-300 group-hover:text-white transition-all duration-300 shrink-0 ${
                              SOCIAL_STYLES[social.iconKey] || 'group-hover:bg-blue-500'
                            }`}
                          >
                            <${SocialBrandIcon} iconKey=${social.iconKey} className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-base font-bold text-white">${social.name}</h3>
                              <span className="text-xs font-mono text-blue-300 truncate">
                                ${social.handle}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 truncate">
                              ${social.description}
                            </p>
                          </div>
                        </div>

                        <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-blue-400/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                          <${LucideIcon} name="ArrowUpRight" size=${16} />
                        </div>
                      </a>
                    `
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})();
