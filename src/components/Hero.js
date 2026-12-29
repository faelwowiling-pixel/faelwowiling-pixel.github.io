// Elevated Dark Developer Hero Section with IDE Profile Frame, Ambient Mesh Glow & Scroll Cue

window.HeroSection = (() => {
  const html = htm.bind(React.createElement);
  const { useState } = React;
  const { LucideIcon } = window.PortfolioIcons;

  return function HeroSection({ data }) {
    const [imgFailed, setImgFailed] = useState(!data.profileImagePlaceholder);

    const scrollTo = (id) => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    return html`
      <section
        id="home"
        className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
      >
        <!-- Layered Ambient Radial Mesh Glows -->
        <div
          className="pointer-events-none absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-blue-600/22 blur-[130px] animate-glow"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/4 -right-24 w-[30rem] h-[30rem] rounded-full bg-violet-600/18 blur-[140px] animate-glow-delayed"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-10 left-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <!-- Left Content -->
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <!-- Live Greeting Pill -->
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill text-xs font-semibold tracking-[0.2em] text-blue-300 uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
                </span>
                <span>${data.greeting}</span>
              </div>

              <!-- Display Heading -->
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.035em] text-gradient-hero leading-[1.08]">
                  ${data.name}
                </h1>
                <p className="text-xl sm:text-2xl lg:text-[1.65rem] font-bold tracking-[-0.02em] text-gradient-accent">
                  ${data.role}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                ${data.description}
              </p>

              <!-- Primary & Secondary CTA Buttons -->
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  type="button"
                  onClick=${() => scrollTo('projects')}
                  className="btn-electric group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-white font-semibold text-sm sm:text-base"
                >
                  <span>Explore Projects</span>
                  <${LucideIcon}
                    name="ArrowRight"
                    size=${18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <button
                  type="button"
                  onClick=${() => scrollTo('contact')}
                  className="glass-pill group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-slate-100 hover:border-blue-400/45 hover:bg-[#152039]/90 font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5"
                >
                  <${LucideIcon} name="MessageSquare" size=${18} className="text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>Let's Connect</span>
                </button>
              </div>

              <!-- Subtle Terminal Code Bar -->
              <div className="pt-4 flex justify-center lg:justify-start">
                <div className="inline-flex max-w-full items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0C1428]/90 border border-white/[0.08] font-mono text-xs text-slate-400 backdrop-blur-xl shadow-lg overflow-hidden">
                  <span className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </span>
                  <span className="text-slate-600">|</span>
                  <span className="truncate">
                    <span className="text-violet-400">const</span>${' '}
                    <span className="text-sky-300">mission</span>${' '}
                    <span className="text-slate-500">=</span>${' '}
                    <span className="text-emerald-300">"Code · Creativity · Innovation"</span>;
                  </span>
                </div>
              </div>
            </div>

            <!-- Right Modern IDE Profile Card -->
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-72 sm:w-80 lg:w-[23rem]">
                <!-- Luminous Back Aura -->
                <div
                  className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-blue-600/35 via-violet-500/25 to-cyan-400/20 blur-2xl opacity-80"
                  aria-hidden="true"
                />

                <!-- Gradient Rim Border -->
                <div className="relative p-[1.5px] rounded-[2rem] animated-gradient-border shadow-[0_25px_70px_-20px_rgba(2,6,23,0.95)]">
                  <div className="relative rounded-[calc(2rem-1.5px)] bg-gradient-to-b from-[#131E36] to-[#0B1224] p-5 overflow-hidden">
                    <!-- Top IDE Bar -->
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/[0.08]">
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                        <span className="w-6 h-6 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center">
                          <${LucideIcon} name="Code2" size=${13} className="text-blue-400" />
                        </span>
                        <span>rafael.profile.tsx</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-[10px] font-mono font-semibold text-blue-300">
                        ITPLN
                      </span>
                    </div>

                    <!-- Profile Photo Frame -->
                    <div className="relative aspect-[4/4.2] rounded-2xl overflow-hidden bg-gradient-to-b from-[#172546] via-[#0F1930] to-[#080D1A] border border-white/[0.09] flex flex-col items-center justify-center">
                      ${!imgFailed && data.profileImagePlaceholder
                        ? html`
                            <img
                              src=${data.profileImagePlaceholder}
                              alt="Rafael Laurent Wowiling"
                              onError=${() => setImgFailed(true)}
                              className="w-full h-full object-cover object-[50%_68%]"
                            />
                          `
                        : html`
                            <div className="absolute inset-0 bg-dot-matrix opacity-40" />
                            <div
                              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-blue-500/15 blur-2xl"
                              aria-hidden="true"
                            />
                            <div className="relative z-10 flex flex-col items-center text-center px-6">
                              <div className="p-[2px] rounded-full bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 mb-4 shadow-[0_0_30px_-5px_rgba(59,130,246,0.65)]">
                                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0D162B] flex items-center justify-center">
                                  <${LucideIcon} name="User" size=${44} className="text-blue-300" />
                                </div>
                              </div>
                              <p className="text-sm font-bold text-white tracking-tight">
                                Rafael Laurent Wowiling
                              </p>
                              <span className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-slate-400">
                                Photo Placeholder
                              </span>
                            </div>
                          `}

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080D1A]/85 to-transparent" />
                    </div>

                    <!-- Frame Footer Status -->
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-slate-300 font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                        <span>Informatics Engineering</span>
                      </div>
                      <span className="font-mono text-blue-400/80">${'<dev />'}</span>
                    </div>
                  </div>
                </div>

                <!-- Clean Non-Overlapping Craft Strip Below Frame -->
                <div className="mt-4 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl glass-pill shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                      <${LucideIcon} name="Layers" size=${15} className="text-blue-300" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Focus
                      </p>
                      <p className="text-xs font-semibold text-white mt-0.5">Code & Creativity</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-blue-300/90 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-400/20">
                    Bento UI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Subtle Scroll Down Cue -->
        <div className="hidden lg:flex justify-center mt-14">
          <button
            type="button"
            onClick=${() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-blue-400 transition-colors"
          >
            <span>scroll</span>
            <${LucideIcon} name="ChevronDown" size=${16} className="animate-bounce" />
          </button>
        </div>
      </section>
    `;
  };
})();
