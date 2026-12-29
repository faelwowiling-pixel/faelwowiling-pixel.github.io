// Accessible Lightbox Modal for viewing certificates with Zoom & Prev/Next Gallery Navigation

window.CertificateModal = (() => {
  const html = htm.bind(React.createElement);
  const { useState, useEffect } = React;
  const { LucideIcon } = window.PortfolioIcons;

  return function CertificateModal({ certificate, list = [], onSelect, onClose }) {
    const [imgError, setImgError] = useState(false);
    const [zoomed, setZoomed] = useState(false);

    const currentIndex = certificate ? list.findIndex((c) => c.id === certificate.id) : -1;
    const hasNav = list.length > 1 && currentIndex !== -1;

    const goPrev = () => {
      if (!hasNav) return;
      const prevIdx = (currentIndex - 1 + list.length) % list.length;
      onSelect(list[prevIdx]);
    };

    const goNext = () => {
      if (!hasNav) return;
      const nextIdx = (currentIndex + 1) % list.length;
      onSelect(list[nextIdx]);
    };

    useEffect(() => {
      setImgError(false);
      setZoomed(false);
    }, [certificate]);

    useEffect(() => {
      if (!certificate) return;
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowLeft') goPrev();
        if (e.key === 'ArrowRight') goNext();
      };
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, [certificate, currentIndex, list.length]);

    if (!certificate) return null;

    const hasImage = Boolean(certificate.image) && !imgError;

    return html`
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#030610]/88 backdrop-blur-xl overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        onClick=${onClose}
      >
        <div
          className="relative w-full max-w-4xl my-auto rounded-[2rem] p-[1px] animated-gradient-border shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)]"
          onClick=${(e) => e.stopPropagation()}
        >
          <div className="relative rounded-[calc(2rem-1px)] bg-[#0E162B] p-5 sm:p-7">
            <!-- Top Bar -->
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                <${LucideIcon} name="Award" size=${15} />
                <span>Certificate Lightbox</span>
                ${hasNav &&
                html`
                  <span className="px-2 py-0.5 rounded-md bg-white/[0.06] font-mono text-[11px] text-slate-300">
                    ${currentIndex + 1} / ${list.length}
                  </span>
                `}
              </div>

              <div className="flex items-center gap-2">
                ${hasNav &&
                html`
                  <div className="flex items-center gap-1 mr-1">
                    <button
                      type="button"
                      onClick=${goPrev}
                      aria-label="Previous certificate"
                      className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-colors"
                    >
                      <${LucideIcon} name="ChevronLeft" size=${18} />
                    </button>
                    <button
                      type="button"
                      onClick=${goNext}
                      aria-label="Next certificate"
                      className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-colors"
                    >
                      <${LucideIcon} name="ChevronRight" size=${18} />
                    </button>
                  </div>
                `}

                ${hasImage &&
                html`
                  <button
                    type="button"
                    onClick=${() => setZoomed((prev) => !prev)}
                    aria-label=${zoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
                    className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
                  >
                    <${LucideIcon} name=${zoomed ? 'ZoomOut' : 'ZoomIn'} size=${15} />
                    <span className="hidden sm:inline">${zoomed ? 'Reset' : 'Zoom'}</span>
                  </button>
                `}

                <button
                  type="button"
                  onClick=${onClose}
                  aria-label="Close certificate lightbox"
                  className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/40 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                >
                  <${LucideIcon} name="X" size=${18} />
                </button>
              </div>
            </div>

            <!-- Certificate Image Lightbox Viewport -->
            <div
              className=${`relative w-full rounded-2xl bg-[#070B16] border border-white/10 overflow-auto flex items-center justify-center shadow-inner ${
                zoomed ? 'max-h-[68vh] p-4' : 'h-64 sm:h-80 md:h-[26rem] p-3'
              }`}
            >
              ${hasImage
                ? html`
                    <img
                      src=${certificate.image}
                      alt=${certificate.title}
                      onClick=${() => setZoomed((prev) => !prev)}
                      onError=${() => setImgError(true)}
                      className=${`object-contain rounded-lg transition-transform duration-300 ${
                        zoomed ? 'scale-150 origin-center cursor-zoom-out' : 'w-full h-full cursor-zoom-in'
                      }`}
                    />
                  `
                : html`
                    <div className="w-full h-full rounded-xl border border-dashed border-blue-400/30 bg-gradient-to-br from-[#0D162B] to-[#080D1A] flex flex-col items-center justify-center text-center px-6 py-8">
                      <div className="w-14 h-14 rounded-2xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 mb-3">
                        <${LucideIcon} name="Upload" size=${26} />
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-white">
                        Upload Certificate Image
                      </p>
                      <p className="text-xs text-slate-400 mt-1.5 max-w-md leading-relaxed">
                        Tambahkan path gambar sertifikat pada properti${' '}
                        <code className="font-mono text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded">
                          image
                        </code>${' '}
                        di <code className="font-mono text-slate-300">src/data/portfolioData.js</code>.
                      </p>
                    </div>
                  `}
            </div>

            <!-- Certificate Details -->
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300">
                  <${LucideIcon} name="Calendar" size=${13} />
                  <span>${certificate.date}</span>
                </span>

                ${certificate.credentialId &&
                html`
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#080D1A] border border-white/10 text-slate-300">
                    <${LucideIcon} name="Hash" size=${13} className="text-violet-400" />
                    <span>ID: ${certificate.credentialId}</span>
                  </span>
                `}
              </div>

              <h3
                id="certificate-modal-title"
                className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug"
              >
                ${certificate.title}
              </h3>

              <p className="inline-flex items-center gap-2 text-sm text-blue-300 font-semibold">
                <${LucideIcon} name="Building2" size=${15} className="text-blue-400 shrink-0" />
                <span>${certificate.issuer}</span>
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                ${certificate.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  };
})();
