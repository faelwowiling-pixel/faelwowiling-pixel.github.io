// Modern Luminous Timeline Experience Section

window.ExperienceSection = (() => {
  const html = htm.bind(React.createElement);
  const { LucideIcon } = window.PortfolioIcons;

  return function ExperienceSection({ items }) {
    return html`
      <section id="experience" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <!-- Section Heading -->
          <div className="reveal mb-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">
              <${LucideIcon} name="Briefcase" size=${14} />
              <span>Experience & Leadership</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-[-0.03em] leading-tight">
              Experience
            </h2>
            <p className="text-slate-400 mt-3 text-base leading-relaxed">
              Pengalaman kerja mahasiswa dan organisasi di bidang hubungan masyarakat, manajemen stakeholder, komunikasi publik, serta media kreatif.
            </p>
          </div>

          <!-- Timeline Container -->
          <div className="relative pl-7 sm:pl-11 space-y-7">
            <!-- Luminous Vertical Rail -->
            <div
              className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-[2px] bg-gradient-to-b from-blue-500 via-violet-500/70 to-transparent"
              aria-hidden="true"
            />

            ${items.map(
              (item, index) => html`
                <div key=${item.role} className=${`reveal reveal-delay-${(index % 3) + 1} relative`}>
                  <!-- Timeline Node -->
                  <span
                    className=${`absolute -left-[25px] sm:-left-[35px] top-8 w-4 h-4 rounded-full border-[3px] border-[#080D1A] ${
                      item.current
                        ? 'bg-blue-400 shadow-[0_0_18px_rgba(59,130,246,0.95)]'
                        : 'bg-violet-400/90 shadow-[0_0_14px_rgba(139,92,246,0.65)]'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="bento-card rounded-3xl p-6 sm:p-8 overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className=${`inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-xs font-semibold ${
                            item.current
                              ? 'bg-blue-500/15 border border-blue-400/35 text-blue-300'
                              : 'bg-white/[0.05] border border-white/10 text-slate-300'
                          }`}
                        >
                          <${LucideIcon} name=${item.icon || 'Users'} size=${13} />
                          <span>${item.type}</span>
                        </span>

                        ${item.position &&
                        html`
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-xs font-semibold text-violet-300">
                            <${LucideIcon} name="Handshake" size=${13} />
                            <span>${item.position}</span>
                          </span>
                        `}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                        ${item.period
                          ? html`
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#090F1E] border border-white/[0.08] text-slate-300">
                                <${LucideIcon} name="Calendar" size=${12} className="text-blue-400" />
                                <span>${item.period}</span>
                              </span>
                            `
                          : html`<span className="px-3 py-1 rounded-xl bg-[#090F1E]/70 border border-white/[0.06]">${item.organization}</span>`}
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/15 border border-blue-400/25 items-center justify-center text-blue-300 shrink-0 mt-0.5 shadow-inner">
                        <${LucideIcon} name=${item.icon || 'Users'} size=${21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                          ${item.role}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-sm">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-blue-300">
                            <${LucideIcon} name="Building2" size=${14} className="text-blue-400" />
                            <span>${item.organization}</span>
                          </span>

                          ${item.department &&
                          html`
                            <span className="inline-flex items-center gap-1.5 text-slate-400">
                              <span className="text-slate-600">•</span>
                              <span>Bagian ${item.department}</span>
                            </span>
                          `}
                        </div>

                        <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed mt-3">
                          ${item.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-5">
                          ${item.highlights.map(
                            (tag) => html`
                              <span
                                key=${tag}
                                className="px-3 py-1 rounded-xl bg-[#090F1E]/95 border border-white/[0.08] text-xs font-medium text-slate-300"
                              >
                                ${tag}
                              </span>
                            `
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              `
            )}
          </div>
        </div>
      </section>
    `;
  };
})();
