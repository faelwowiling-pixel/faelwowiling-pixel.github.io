// Minimalist Refined Footer with gradient top hairline & dynamic year copyright

window.FooterSection = (() => {
  const html = htm.bind(React.createElement);
  const { LucideIcon } = window.PortfolioIcons;

  return function FooterSection({ brand }) {
    const currentYear = new Date().getFullYear();

    return html`
      <footer className="relative bg-[#060A15]/95">
        <div className="section-divider" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <a href="#home" className="group inline-flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <${LucideIcon} name="Terminal" size=${14} className="text-white" />
            </span>
            <span className="text-base font-extrabold tracking-tight text-white">
              Rafael<span className="text-gradient-accent">.dev</span>
            </span>
          </a>

          <p className="text-sm text-slate-400">
            Designed & Developed with passion by Rafael.
          </p>

          <p className="text-xs font-mono text-slate-500">
            © ${currentYear} Rafael Laurent Wowiling. All rights reserved.
          </p>
        </div>
      </footer>
    `;
  };
})();
