// Modern Asymmetric Bento Grid About Section

window.AboutBento = (() => {
  const html = htm.bind(React.createElement);
  const { useState } = React;
  const { LucideIcon } = window.PortfolioIcons;

  const INTEREST_ACCENTS = [
    'group-hover:border-blue-400/40 group-hover:bg-blue-500/[0.07]',
    'group-hover:border-violet-400/40 group-hover:bg-violet-500/[0.07]',
    'group-hover:border-cyan-400/40 group-hover:bg-cyan-500/[0.07]',
    'group-hover:border-indigo-400/40 group-hover:bg-indigo-500/[0.07]',
  ];

  return function AboutBento({ aboutData, profileImage }) {
    const [imgFailed, setImgFailed] = useState(!profileImage);
    const { profileCard, aboutCard, educationCard, interests } = aboutData;

    return html`
      <section id="about" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <!-- Section Heading -->
          <div className="reveal mb-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">
              <${LucideIcon} name="User" size=${14} />
              <span>About Me</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-[-0.03em] leading-tight">
              Mengenal Lebih Dekat
            </h2>
            <p className="text-slate-400 mt-3 text-base leading-relaxed">
              Ringkasan profil akademik, latar belakang pendidikan, dan bidang minat teknologi yang sedang saya tekuni.
            </p>
          </div>

          <!-- Asymmetric Bento Grid (12 Columns) -->
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <!-- 1. Profile Card (Span 5 cols) -->
            <div className="reveal reveal-delay-1 md:col-span-5 bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
              <div
                className="pointer-events-none absolute -top-20 -right-16 w-52 h-52 rounded-full bg-blue-500/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center md:items-start lg:items-center gap-5">
                <!-- Avatar Ring -->
                <div className="p-[2px] rounded-2xl bg-gradient-to-br from-blue-500/70 via-violet-500/50 to-cyan-400/40 shrink-0 shadow-lg">
                  <div className="w-[4.75rem] h-[4.75rem] rounded-[14px] overflow-hidden bg-[#0B1222] flex items-center justify-center">
                    ${!imgFailed && profileImage
                      ? html`
                          <img
                            src=${profileImage}
                            alt=${profileCard.name}
                            onError=${() => setImgFailed(true)}
                            className="w-full h-full object-cover object-[53%_36%] scale-125"
                          />
                        `
                      : html`<${LucideIcon} name="User" size=${32} className="text-blue-300" />`}
                  </div>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[11px] font-semibold mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    <span>Student Profile</span>
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
                    ${profileCard.name}
                  </h3>
                  <p className="text-sm text-blue-300/95 font-medium mt-1">
                    ${profileCard.status}
                  </p>
                </div>
              </div>

              <div className="relative mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-2 font-medium text-slate-300">
                  <${LucideIcon} name="MapPin" size=${14} className="text-blue-400" />
                  <span>${profileCard.university}</span>
                </span>
                <span className="font-mono text-blue-400/75">Rafael.dev</span>
              </div>
            </div>

            <!-- 2. About Card (Span 7 cols) -->
            <div className="reveal reveal-delay-2 md:col-span-7 bento-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div
                className="pointer-events-none absolute -bottom-16 -right-10 w-60 h-60 rounded-full bg-violet-500/15 blur-3xl"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute top-5 right-7 font-mono text-5xl font-bold text-white/[0.03] select-none"
                aria-hidden="true"
              >
                ${'</>'}
              </span>

              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-400/30 flex items-center justify-center">
                      <${LucideIcon} name="Terminal" size=${17} className="text-blue-300" />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">${aboutCard.title}</h3>
                  </div>
                  <span className="font-mono text-xs text-slate-500 hidden sm:inline">
                    // about.md
                  </span>
                </div>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  ${aboutCard.summary}
                </p>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-xl bg-[#090F1E]/90 border border-white/[0.08] text-xs font-mono text-blue-300">
                  Clean Code
                </span>
                <span className="px-3 py-1 rounded-xl bg-[#090F1E]/90 border border-white/[0.08] text-xs font-mono text-violet-300">
                  Modern Web
                </span>
                <span className="px-3 py-1 rounded-xl bg-[#090F1E]/90 border border-white/[0.08] text-xs font-mono text-cyan-300">
                  User-Centered Design
                </span>
              </div>
            </div>

            <!-- 3. Education Card (Span 6 cols) -->
            <div className="reveal reveal-delay-3 md:col-span-6 bento-card rounded-3xl p-6 sm:p-7 overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-0 right-0 w-44 h-44 rounded-full bg-blue-600/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex items-start gap-4">
                <div className="w-13 h-13 p-3 rounded-2xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 border border-blue-400/35 flex items-center justify-center shrink-0 shadow-[0_0_24px_-6px_rgba(59,130,246,0.55)]">
                  <${LucideIcon} name="GraduationCap" size=${24} className="text-blue-300" />
                </div>

                <div className="space-y-1.5">
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400">
                    ${educationCard.label}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    ${educationCard.degree}
                  </h3>
                  <p className="text-slate-300 font-medium text-sm sm:text-base">
                    ${educationCard.institution}
                  </p>
                </div>
              </div>
            </div>

            <!-- 4. Interest Card (Span 6 cols) -->
            <div className="reveal reveal-delay-4 md:col-span-6 bento-card rounded-3xl p-6 sm:p-7 overflow-hidden">
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                    Areas of Interest
                  </span>
                  <${LucideIcon} name="Compass" size=${16} className="text-slate-400" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${interests.map(
                    (item, idx) => html`
                      <div
                        key=${item.name}
                        className=${`group flex items-center gap-3 p-3 rounded-2xl bg-[#090F1E]/85 border border-white/[0.07] transition-all duration-300 ${
                          INTEREST_ACCENTS[idx % INTEREST_ACCENTS.length]
                        }`}
                      >
                        <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-blue-300 group-hover:scale-105 transition-transform shrink-0">
                          <${LucideIcon} name=${item.icon} size=${16} />
                        </div>
                        <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                          ${item.name}
                        </span>
                      </div>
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
