// Curated Dark Bento Certificates Gallery with Year Filter & Lightbox Preview

window.CertificatesSection = (() => {
  const html = htm.bind(React.createElement);
  const { useState, useMemo } = React;
  const { LucideIcon } = window.PortfolioIcons;

  function CertificateThumbnail({ cert, onOpen }) {
    const [imgError, setImgError] = useState(false);
    const hasImage = Boolean(cert.image) && !imgError;

    return html`
      <button
        type="button"
        onClick=${() => onOpen(cert)}
        className="group/thumb relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-b from-[#070B16] to-[#0B1325] border border-white/[0.09] hover:border-blue-400/50 transition-all flex items-center justify-center p-2.5 text-left focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner"
        aria-label=${`Lihat gambar sertifikat ${cert.title}`}
      >
        ${hasImage
          ? html`
              <img
                src=${cert.image}
                alt=${cert.title}
                loading="lazy"
                onError=${() => setImgError(true)}
                className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover/thumb:scale-[1.04]"
              />
            `
          : html`
              <div className="w-full h-full rounded-xl border border-dashed border-blue-400/25 bg-gradient-to-br from-[#0D162B] to-[#080D1A] flex flex-col items-center justify-center gap-2.5 px-4 text-center">
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 group-hover/thumb:scale-110 transition-transform">
                  <${LucideIcon} name="Upload" size=${20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-200">
                    Upload Certificate Image
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                    Click to preview details
                  </p>
                </div>
              </div>
            `}

        <!-- Hover Glass Overlay Pill -->
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A]/75 via-transparent to-transparent opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#080D1A]/90 border border-blue-400/35 backdrop-blur-md text-[11px] font-semibold text-blue-200 opacity-0 translate-y-1 group-hover/thumb:opacity-100 group-hover/thumb:translate-y-0 transition-all duration-300 shadow-lg">
          <${LucideIcon} name="ZoomIn" size=${13} />
          <span>Preview</span>
        </span>
      </button>
    `;
  }

  return function CertificatesSection({ meta, certificates, onSelectCertificate }) {
    const [selectedYear, setSelectedYear] = useState('All');

    const sortedCertificates = useMemo(() => {
      return [...certificates].sort((a, b) =>
        (b.issueDateSort || '').localeCompare(a.issueDateSort || '')
      );
    }, [certificates]);

    const years = useMemo(() => {
      const uniqueYears = Array.from(
        new Set(sortedCertificates.map((c) => (c.issueDateSort || '').slice(0, 4)).filter(Boolean))
      );
      return ['All', ...uniqueYears];
    }, [sortedCertificates]);

    const visibleCertificates = useMemo(() => {
      if (selectedYear === 'All') return sortedCertificates;
      return sortedCertificates.filter((c) => (c.issueDateSort || '').startsWith(selectedYear));
    }, [sortedCertificates, selectedYear]);

    return html`
      <section id="certificates" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <!-- Section Heading & Year Filter -->
          <div className="reveal mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">
                <${LucideIcon} name="Award" size=${14} />
                <span>Certifications</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-[-0.03em] leading-tight">
                ${meta.title}
              </h2>
              <p className="text-slate-400 mt-3 text-base leading-relaxed">
                ${meta.subtitle}
              </p>
            </div>

            <!-- Year Filter Dock -->
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl glass-pill w-fit"
              role="tablist"
              aria-label="Filter certificates by year"
            >
              ${years.map((year) => {
                const isActive = selectedYear === year;
                const count =
                  year === 'All'
                    ? sortedCertificates.length
                    : sortedCertificates.filter((c) => (c.issueDateSort || '').startsWith(year)).length;

                return html`
                  <button
                    key=${year}
                    type="button"
                    role="tab"
                    aria-selected=${isActive}
                    onClick=${() => setSelectedYear(year)}
                    className=${`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_6px_18px_-6px_rgba(59,130,246,0.75)]'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>${year}</span>
                    <span
                      className=${`px-1.5 py-0.5 rounded-md font-mono text-[10px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white/[0.06] text-slate-400'
                      }`}
                    >
                      ${count}
                    </span>
                  </button>
                `;
              })}
            </div>
          </div>

          <!-- Responsive Dark Bento Grid -->
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${visibleCertificates.map(
              (cert, index) => html`
                <article
                  key=${`${selectedYear}-${cert.id}`}
                  style=${{ animationDelay: `${Math.min(index * 45, 270)}ms` }}
                  className="animate-card-enter group bento-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between h-full overflow-hidden"
                >
                  <div>
                    <!-- Certificate Thumbnail -->
                    <${CertificateThumbnail}
                      cert=${cert}
                      onOpen=${(selected) => onSelectCertificate(selected, visibleCertificates)}
                    />

                    <!-- Date & ID Meta Row -->
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-blue-500/12 border border-blue-400/25 text-blue-300">
                        <${LucideIcon} name="Calendar" size=${12} />
                        <span>${cert.date}</span>
                      </span>

                      ${cert.credentialId &&
                      html`
                        <span
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#090F1E]/90 border border-white/[0.08] text-slate-300 max-w-full truncate"
                          title=${`ID: ${cert.credentialId}`}
                        >
                          <${LucideIcon} name="Hash" size=${11} className="text-violet-400 shrink-0" />
                          <span className="truncate">${cert.credentialId}</span>
                        </span>
                      `}
                    </div>

                    <!-- Title & Issuer -->
                    <h3 className="mt-3.5 text-[1.08rem] font-bold text-white tracking-tight leading-snug group-hover:text-blue-200 transition-colors">
                      ${cert.title}
                    </h3>

                    <div className="mt-2 flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                      <${LucideIcon} name="Building2" size=${14} className="text-blue-400 shrink-0 mt-0.5" />
                      <span>${cert.issuer}</span>
                    </div>

                    <!-- Description -->
                    <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                      ${cert.description}
                    </p>
                  </div>

                  <!-- Action Footer -->
                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick=${() => onSelectCertificate(cert, visibleCertificates)}
                      className="btn-electric inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold"
                    >
                      <span>View Certificate</span>
                      <${LucideIcon} name="ZoomIn" size=${15} />
                    </button>

                    <span className="text-xs font-mono text-slate-500">
                      #${String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </article>
              `
            )}
          </div>
        </div>
      </section>
    `;
  };
})();
