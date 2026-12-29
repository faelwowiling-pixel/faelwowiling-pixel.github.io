// Modern Dark Bento Skills Section with signature color aura & icon pedestal

window.SkillsSection = (() => {
  const html = htm.bind(React.createElement);
  const { LucideIcon, TechLogo } = window.PortfolioIcons;

  const SKILL_BARS = {
    html: 'from-orange-500 to-red-500',
    css: 'from-blue-500 to-cyan-400',
    javascript: 'from-yellow-400 to-amber-500',
    php: 'from-indigo-400 to-violet-500',
    python: 'from-sky-400 to-amber-300',
    mysql: 'from-cyan-400 to-blue-500',
  };

  return function SkillsSection({ skills }) {
    return html`
      <section id="skills" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <!-- Section Heading -->
          <div className="reveal mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">
                <${LucideIcon} name="Cpu" size=${14} />
                <span>Tech Stack</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-[-0.03em] leading-tight">
                Skills & Technologies
              </h2>
              <p className="text-slate-400 mt-3 text-base leading-relaxed">
                Teknologi inti yang saya gunakan untuk merancang, membangun, dan mengelola aplikasi web serta basis data.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill font-mono text-xs text-slate-300 w-fit">
              <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
              <span>${skills.length} Core Technologies</span>
            </span>
          </div>

          <!-- Grid Cards -->
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${skills.map(
              (skill, idx) => html`
                <div
                  key=${skill.name}
                  className=${`reveal reveal-delay-${(idx % 3) + 1} group bento-card ${skill.borderHover} rounded-3xl p-6 overflow-hidden cursor-default`}
                >
                  <!-- Signature Color Hover Aura -->
                  <div
                    className=${`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${skill.accent} blur-2xl opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#090F1E]/95 border border-white/[0.09] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-3 group-hover:border-white/25 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                      <${TechLogo} iconKey=${skill.iconKey} className="w-8 h-8" />
                    </div>

                    <div className="min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400/90">
                        ${skill.category}
                      </span>
                      <h3 className="text-lg font-bold text-white tracking-tight mt-0.5 group-hover:text-blue-200 transition-colors">
                        ${skill.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                        ${skill.description}
                      </p>
                    </div>
                  </div>

                  <!-- Bottom Accent Bar -->
                  <div className="relative z-10 mt-5 h-[2px] w-full rounded-full bg-white/[0.05] overflow-hidden">
                    <div
                      className=${`h-full w-1/3 group-hover:w-full rounded-full bg-gradient-to-r ${
                        SKILL_BARS[skill.iconKey] || 'from-blue-500 to-violet-500'
                      } transition-all duration-500`}
                    />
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
