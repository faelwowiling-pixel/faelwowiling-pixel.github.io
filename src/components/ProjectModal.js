// Accessible Project Detail Modal for inspecting project overview and placeholder links

window.ProjectModal = (() => {
  const html = htm.bind(React.createElement);
  const { useEffect } = React;
  const { LucideIcon } = window.PortfolioIcons;

  return function ProjectModal({ project, onClose }) {
    useEffect(() => {
      if (!project) return;
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, [project, onClose]);

    if (!project) return null;

    return html`
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#040711]/80 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick=${onClose}
      >
        <div
          className="relative w-full max-w-xl rounded-3xl bg-[#111A2E] border border-white/15 p-6 sm:p-8 shadow-2xl"
          onClick=${(e) => e.stopPropagation()}
        >
          <!-- Close Button -->
          <button
            type="button"
            onClick=${onClose}
            aria-label="Close project modal"
            className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
          >
            <${LucideIcon} name="X" size=${18} />
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <${LucideIcon} name="Layers" size=${14} />
            <span>${project.subtitle}</span>
          </span>

          <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-white mt-2">
            ${project.title}
          </h3>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4">
            ${project.description}
          </p>

          <div className="mt-6">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              ${project.technologies.map(
                (tech) => html`
                  <span
                    key=${tech}
                    className="px-3 py-1 rounded-lg bg-[#080D1A] border border-white/10 text-xs font-mono text-blue-300"
                  >
                    ${tech}
                  </span>
                `
              )}
            </div>
          </div>

          ${project.isPlaceholderLink &&
          html`
            <div className="mt-6 p-3.5 rounded-2xl bg-blue-500/10 border border-blue-400/25 flex items-start gap-3 text-xs text-slate-300">
              <${LucideIcon} name="Info" size=${16} className="text-blue-400 mt-0.5 shrink-0" />
              <span>
                Tautan live demo untuk proyek ini masih menggunakan placeholder dan dapat diperbarui pada berkas data portofolio saat deployment tersedia.
              </span>
            </div>
          `}

          <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
            <a
              href=${project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-sm font-semibold text-white transition-colors"
            >
              <${LucideIcon} name="Github" size=${16} />
              <span>${project.isPlaceholderLink ? 'GitHub Profile' : 'Repository'}</span>
            </a>

            ${!project.isPlaceholderLink && project.liveUrl && project.liveUrl.startsWith('http')
              ? html`
                  <a
                    href=${project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-electric inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                  >
                    <span>Visit Live Site</span>
                    <${LucideIcon} name="ExternalLink" size=${15} />
                  </a>
                `
              : project.id === 'portfolio'
                ? html`
                    <a
                      href="#home"
                      onClick=${onClose}
                      className="btn-electric inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                    >
                      <span>Currently Viewing</span>
                      <${LucideIcon} name="ExternalLink" size=${15} />
                    </a>
                  `
                : html`
                    <button
                      type="button"
                      onClick=${onClose}
                      className="btn-electric inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                    >
                      <span>Tutup Preview</span>
                    </button>
                  `}
          </div>
        </div>
      </div>
    `;
  };
})();
