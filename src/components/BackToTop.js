// Floating Back to Top Button

window.BackToTop = (() => {
  const html = htm.bind(React.createElement);
  const { LucideIcon } = window.PortfolioIcons;

  return function BackToTop({ visible }) {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return html`
      <button
        type="button"
        onClick=${scrollToTop}
        aria-label="Back to top"
        className=${`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-2xl bg-[#111A2E]/90 hover:bg-blue-600 border border-blue-400/30 text-blue-300 hover:text-white shadow-xl backdrop-blur-md flex items-center justify-center transition-all duration-300 ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <${LucideIcon} name="ChevronUp" size=${20} />
      </button>
    `;
  };
})();
