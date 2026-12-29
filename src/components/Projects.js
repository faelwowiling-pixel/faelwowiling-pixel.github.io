// Modern Bento Grid Projects Section with Rich App-Window UI Thumbnails

window.ProjectsSection = (() => {
  const html = htm.bind(React.createElement);
  const { LucideIcon } = window.PortfolioIcons;

  function ProjectThumbnail({ type }) {
    if (type === 'pharmatrack') {
      return html`
        <div className="relative h-60 sm:h-68 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#0B1730] via-[#0F2142] to-[#081022] border border-white/[0.09] p-4 sm:p-5 flex flex-col justify-between group-hover:border-blue-400/40 transition-all duration-500">
          <div className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-emerald-500/15 blur-3xl" />

          <!-- Browser Window Chrome -->
          <div className="relative flex items-center justify-between pb-3 border-b border-white/[0.07]">
            <div className="flex items-center gap-2">
              <span className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              </span>
              <span className="ml-2 font-mono text-[11px] text-slate-300">pharmatrack.app/dashboard</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
              Pharmacy Web
            </span>
          </div>

          <!-- Stylized Dashboard Layout -->
          <div className="relative grid grid-cols-12 gap-3 my-auto py-3 group-hover:scale-[1.015] transition-transform duration-500">
            <div className="col-span-4 rounded-xl bg-[#091224]/90 border border-white/[0.07] p-3 flex flex-col justify-between">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center shadow-inner">
                <${LucideIcon} name="Cross" size=${16} className="text-emerald-300" />
              </div>
              <div className="space-y-1.5 mt-4">
                <div className="h-2 w-16 rounded-full bg-emerald-400/40" />
                <div className="h-1.5 w-11 rounded-full bg-white/15" />
                <div className="h-1.5 w-14 rounded-full bg-white/10" />
              </div>
            </div>

            <div className="col-span-8 rounded-xl bg-[#091224]/90 border border-white/[0.07] p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-24 rounded-full bg-blue-400/45" />
                <div className="flex gap-1.5">
                  <span className="h-2 w-8 rounded-full bg-emerald-400/35" />
                  <span className="h-2 w-6 rounded-full bg-violet-400/35" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-9 rounded-lg bg-white/[0.04] border border-white/[0.05]" />
                <div className="h-9 rounded-lg bg-blue-500/10 border border-blue-400/20" />
                <div className="h-9 rounded-lg bg-emerald-500/10 border border-emerald-400/20" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded-full bg-white/[0.08]" />
                <div className="h-2 w-4/5 rounded-full bg-white/[0.05]" />
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Inventory & Pharmacy Workflow</span>
            <span className="text-blue-400">Preview</span>
          </div>
        </div>
      `;
    }

    if (type === 'energyfy') {
      return html`
        <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#0A1A2B] via-[#0E273B] to-[#081224] border border-white/[0.09] p-4 sm:p-5 flex flex-col justify-between group-hover:border-cyan-400/40 transition-all duration-500">
          <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-cyan-400/15 blur-3xl" />

          <div className="relative flex items-center justify-between pb-2.5 border-b border-white/[0.07]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span className="font-mono text-[11px] text-slate-300">energyfy.web</span>
            </div>
            <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center">
              <${LucideIcon} name="Zap" size=${14} className="text-cyan-300" />
            </div>
          </div>

          <div className="relative rounded-xl bg-[#091224]/90 border border-white/[0.07] p-3.5 space-y-2.5 my-auto group-hover:scale-[1.02] transition-transform duration-500">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400/30 text-[10px] font-mono text-cyan-300">
                Education
              </span>
              <span className="px-2 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/30 text-[10px] font-mono text-violet-300">
                Consultation
              </span>
            </div>
            <div className="h-2.5 w-4/5 rounded-full bg-white/15" />
            <div className="h-2 w-3/5 rounded-full bg-white/10" />
            <div className="flex items-end gap-1.5 pt-1 h-8">
              <span className="w-1/5 h-4 rounded-t bg-cyan-400/30" />
              <span className="w-1/5 h-6 rounded-t bg-cyan-400/45" />
              <span className="w-1/5 h-5 rounded-t bg-blue-400/40" />
              <span className="w-1/5 h-7 rounded-t bg-cyan-300/60" />
              <span className="w-1/5 h-8 rounded-t bg-gradient-to-t from-blue-500/50 to-cyan-300/70" />
            </div>
          </div>

          <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Energi Baru Terbarukan</span>
            <span className="text-cyan-400">Preview</span>
          </div>
        </div>
      `;
    }

    return html`
      <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#101835] via-[#151F42] to-[#090F22] border border-white/[0.09] p-4 sm:p-5 flex flex-col justify-between group-hover:border-violet-400/40 transition-all duration-500">
        <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative flex items-center justify-between pb-2.5 border-b border-white/[0.07]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
            <span className="font-mono text-[11px] text-slate-300">rafael.dev</span>
          </div>
          <div className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-400/35 flex items-center justify-center">
            <${LucideIcon} name="LayoutGrid" size=${14} className="text-violet-300" />
          </div>
        </div>

        <!-- Mini Bento Layout Preview -->
        <div className="relative grid grid-cols-12 gap-2 my-auto group-hover:scale-[1.02] transition-transform duration-500">
          <div className="col-span-7 h-20 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/10 border border-blue-400/30 p-2.5 flex flex-col justify-between">
            <div className="h-2 w-10 rounded-full bg-blue-300/60" />
            <div className="space-y-1">
              <div className="h-2 w-20 rounded-full bg-white/25" />
              <div className="h-1.5 w-14 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="col-span-5 grid grid-rows-2 gap-2">
            <div className="rounded-xl bg-violet-500/15 border border-violet-400/30 p-2 flex items-center">
              <div className="h-2 w-10 rounded-full bg-violet-300/50" />
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-2 flex items-center">
              <div className="h-2 w-12 rounded-full bg-cyan-300/40" />
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Dark Developer Bento UI</span>
          <span className="text-violet-400">Preview</span>
        </div>
      </div>
    `;
  }

  return function ProjectsSection({ projects, onSelectProject }) {
    return html`
      <section id="projects" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <!-- Section Heading -->
          <div className="reveal mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">
                <${LucideIcon} name="FolderGit2" size=${14} />
                <span>Selected Works</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-[-0.03em] leading-tight">
                Featured Projects
              </h2>
              <p className="text-slate-400 mt-3 text-base leading-relaxed">
                Kumpulan proyek web yang berfokus pada fungsionalitas, struktur kode yang rapi, dan desain antarmuka modern.
              </p>
            </div>
          </div>

          <!-- Asymmetric Bento Grid -->
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            ${projects.map((project, index) => {
              const isFeatured = index === 0;
              return html`
                <article
                  key=${project.id}
                  className=${`reveal reveal-delay-${index + 1} group bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden ${
                    isFeatured ? 'lg:col-span-12' : 'lg:col-span-6'
                  }`}
                >
                  <div
                    className=${`grid gap-6 items-center ${
                      isFeatured ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
                    }`}
                  >
                    <!-- Thumbnail -->
                    <div className=${isFeatured ? 'lg:col-span-6' : ''}>
                      <${ProjectThumbnail} type=${project.mockupType} />
                    </div>

                    <!-- Content -->
                    <div className=${`flex flex-col justify-between h-full ${isFeatured ? 'lg:col-span-6 lg:pl-2' : ''}`}>
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                            ${project.subtitle}
                          </span>
                          ${isFeatured &&
                          html`
                            <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-blue-500/20 to-violet-500/20 border border-blue-400/35 text-[11px] font-semibold text-blue-200">
                              Featured
                            </span>
                          `}
                        </div>

                        <h3 className="text-2xl sm:text-[1.65rem] font-extrabold text-white tracking-tight group-hover:text-blue-200 transition-colors">
                          ${project.title}
                        </h3>

                        <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed mt-3">
                          ${project.description}
                        </p>

                        <!-- Tech Stack Pills -->
                        <div className="flex flex-wrap gap-2 mt-5">
                          ${project.technologies.map(
                            (tech) => html`
                              <span
                                key=${tech}
                                className="px-3 py-1 rounded-xl bg-[#090F1E]/95 border border-white/[0.08] text-xs font-mono text-slate-300 group-hover:border-blue-400/20 transition-colors"
                              >
                                ${tech}
                              </span>
                            `
                          )}
                        </div>
                      </div>

                      <!-- Action Button -->
                      <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick=${() => onSelectProject(project)}
                            className="btn-electric inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold"
                          >
                            <span>View Project</span>
                            <${LucideIcon} name="ArrowUpRight" size=${16} />
                          </button>

                          ${!project.isPlaceholderLink && project.liveUrl && project.liveUrl.startsWith('http') &&
                          html`
                            <a
                              href=${project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="glass-pill inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-blue-300 hover:text-white hover:border-blue-400/45 transition-all"
                            >
                              <span>Live Demo</span>
                              <${LucideIcon} name="ExternalLink" size=${14} />
                            </a>
                          `}
                        </div>

                        <span className="text-xs font-mono text-slate-500">
                          0${index + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              `;
            })}
          </div>
        </div>
      </section>
    `;
  };
})();
