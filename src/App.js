// Root Application Component combining all modular portfolio sections & visual polish

(() => {
  const html = htm.bind(React.createElement);
  const { useState } = React;
  const data = window.PORTFOLIO_DATA;
  const {
    useScrolled,
    useScrollProgress,
    useActiveSection,
    useScrollRevealObserver,
    useCardSpotlight,
  } = window.PortfolioHooks;

  function App() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [certificateModalState, setCertificateModalState] = useState({
      certificate: null,
      list: [],
    });

    const isScrolled = useScrolled(32);
    const scrollProgress = useScrollProgress();
    const activeSection = useActiveSection(data.navLinks.map((l) => l.id));

    useScrollRevealObserver();
    useCardSpotlight();

    const handleSelectCertificate = (certificate, list) => {
      setCertificateModalState({ certificate, list: list || data.certificates });
    };

    return html`
      <div className="min-h-screen bg-[#080D1A] text-slate-100 relative selection:bg-blue-500/30 selection:text-white">
        <!-- Top Reading Scroll Progress Bar -->
        <div
          className="fixed top-0 left-0 z-[60] h-[2.5px] scroll-progress-bar transition-[width] duration-75"
          style=${{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <!-- Subtle Background Grid & Ambient Noise Texture -->
        <div
          className="pointer-events-none fixed inset-0 bg-dev-grid opacity-80"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed inset-0 bg-noise-overlay"
          aria-hidden="true"
        />

        <!-- Navigation -->
        <${window.Navbar}
          brand=${data.brand}
          links=${data.navLinks}
          activeSection=${activeSection}
          isScrolled=${isScrolled}
        />

        <!-- Main Content -->
        <main className="relative z-10">
          <${window.HeroSection} data=${data.hero} />
          <div className="max-w-6xl mx-auto px-5 sm:px-8"><div className="section-divider" /></div>

          <${window.AboutBento}
            aboutData=${data.about}
            profileImage=${data.hero.profileImagePlaceholder}
          />
          <div className="max-w-6xl mx-auto px-5 sm:px-8"><div className="section-divider" /></div>

          <${window.SkillsSection} skills=${data.skills} />
          <div className="max-w-6xl mx-auto px-5 sm:px-8"><div className="section-divider" /></div>

          <${window.ProjectsSection}
            projects=${data.projects}
            onSelectProject=${setSelectedProject}
          />
          <div className="max-w-6xl mx-auto px-5 sm:px-8"><div className="section-divider" /></div>

          <${window.ExperienceSection} items=${data.experience} />
          <div className="max-w-6xl mx-auto px-5 sm:px-8"><div className="section-divider" /></div>

          <${window.CertificatesSection}
            meta=${data.certificatesSection}
            certificates=${data.certificates}
            onSelectCertificate=${handleSelectCertificate}
          />
          <div className="max-w-6xl mx-auto px-5 sm:px-8"><div className="section-divider" /></div>

          <${window.ContactSection} contact=${data.contact} />
        </main>

        <!-- Footer -->
        <${window.FooterSection} brand=${data.brand} />

        <!-- Back To Top Button -->
        <${window.BackToTop} visible=${isScrolled} />

        <!-- Project Details Modal -->
        <${window.ProjectModal}
          project=${selectedProject}
          onClose=${() => setSelectedProject(null)}
        />

        <!-- Certificate Lightbox Modal -->
        <${window.CertificateModal}
          certificate=${certificateModalState.certificate}
          list=${certificateModalState.list}
          onSelect=${(nextCert) =>
            setCertificateModalState((prev) => ({ ...prev, certificate: nextCert }))
          }
          onClose=${() => setCertificateModalState({ certificate: null, list: [] })}
        />
      </div>
    `;
  }

  const rootElement = document.getElementById('root');
  if (rootElement) {
    ReactDOM.createRoot(rootElement).render(html`<${App} />`);
  }
})();
