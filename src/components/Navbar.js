// Floating Glassmorphic Navbar with scroll-reactive dock transition & active pill indicator

window.Navbar = (() => {
  const html = htm.bind(React.createElement);
  const { useState, useEffect } = React;
  const { LucideIcon } = window.PortfolioIcons;

  return function Navbar({ brand, links, activeSection, isScrolled }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setMobileOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleNavClick = (e, id) => {
      e.preventDefault();
      setMobileOpen(false);
      const target = document.getElementById(id);
      if (target) {
        const yOffset = -84;
        const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    return html`
      <header
        className=${`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-2.5 sm:py-3' : 'py-3 sm:py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav
            className=${`h-14 sm:h-16 px-4 sm:px-5 rounded-2xl flex items-center justify-between transition-all duration-300 ${
              isScrolled || mobileOpen
                ? 'bg-[#0A1124]/85 backdrop-blur-2xl border border-white/12 shadow-[0_16px_45px_-16px_rgba(2,6,23,0.9),inset_0_1px_0_rgba(255,255,255,0.08)]'
                : 'bg-transparent border border-transparent'
            }`}
            aria-label="Primary Navigation"
          >
            <!-- Logo -->
            <a
              href="#home"
              onClick=${(e) => handleNavClick(e, 'home')}
              className="group inline-flex items-center gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-white shrink-0"
            >
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-violet-600 flex items-center justify-center shadow-[0_0_20px_-4px_rgba(59,130,246,0.75)] ring-1 ring-white/20 group-hover:scale-105 transition-transform">
                <${LucideIcon} name="Terminal" size=${15} className="text-white" />
              </span>
              <span className="tracking-[-0.02em]">
                Rafael<span className="text-gradient-accent">.dev</span>
              </span>
            </a>

            <!-- Desktop Menu Dock -->
            <ul className="hidden md:flex items-center gap-0.5 lg:gap-1 bg-white/[0.03] border border-white/[0.07] rounded-full p-1 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              ${links.map((link) => {
                const isActive = activeSection === link.id;
                return html`
                  <li key=${link.id}>
                    <a
                      href=${`#${link.id}`}
                      onClick=${(e) => handleNavClick(e, link.id)}
                      className=${`relative px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] font-medium transition-all duration-200 inline-block whitespace-nowrap ${
                        isActive
                          ? 'text-white bg-gradient-to-r from-blue-500/25 to-violet-500/20 border border-blue-400/35 shadow-[0_0_18px_-4px_rgba(59,130,246,0.65)]'
                          : 'text-slate-300/90 hover:text-white hover:bg-white/[0.06] border border-transparent'
                      }`}
                    >
                      ${link.label}
                    </a>
                  </li>
                `;
              })}
            </ul>

            <!-- Desktop CTA -->
            <div className="hidden lg:flex items-center shrink-0">
              <a
                href="#contact"
                onClick=${(e) => handleNavClick(e, 'contact')}
                className="btn-electric inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs lg:text-sm font-semibold text-white"
              >
                <span>Let's Connect</span>
                <${LucideIcon} name="ArrowUpRight" size=${15} />
              </a>
            </div>

            <!-- Mobile Hamburger -->
            <button
              type="button"
              onClick=${() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#111A2E]/90 border border-white/10 text-slate-200 hover:text-white hover:border-blue-400/40 transition-colors"
              aria-label=${mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded=${mobileOpen}
            >
              <${LucideIcon} name=${mobileOpen ? 'X' : 'Menu'} size=${20} />
            </button>
          </nav>

          <!-- Mobile Menu Panel -->
          <div
            className=${`md:hidden overflow-hidden transition-all duration-300 ease-out mt-2 rounded-2xl ${
              mobileOpen
                ? 'max-h-[28rem] opacity-100 border border-white/12 bg-[#0A1124]/95 backdrop-blur-2xl shadow-2xl'
                : 'max-h-0 opacity-0 border border-transparent'
            }`}
          >
            <div className="p-3 space-y-1">
              ${links.map((link) => {
                const isActive = activeSection === link.id;
                return html`
                  <a
                    key=${link.id}
                    href=${`#${link.id}`}
                    onClick=${(e) => handleNavClick(e, link.id)}
                    className=${`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500/20 to-violet-500/15 text-blue-300 border border-blue-400/30'
                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>${link.label}</span>
                    ${isActive && html`<span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />`}
                  </a>
                `;
              })}
            </div>
          </div>
        </div>
      </header>
    `;
  };
})();
