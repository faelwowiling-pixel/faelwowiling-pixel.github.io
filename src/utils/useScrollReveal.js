// Custom hooks for scroll reveal, scroll progress, cursor spotlight, and active section tracking

window.PortfolioHooks = (() => {
  const { useState, useEffect } = React;

  function useScrolled(threshold = 24) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > threshold);
      };
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, [threshold]);

    return isScrolled;
  }

  function useScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      const handleScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        setProgress(pct);
      };
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return progress;
  }

  function useActiveSection(sectionIds) {
    const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

    useEffect(() => {
      const handleScroll = () => {
        const scrollPosition = window.scrollY + 160;
        let current = sectionIds[0] || 'home';

        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPosition) {
            current = id;
          }
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          current = sectionIds[sectionIds.length - 1] || current;
        }

        setActiveSection(current);
      };

      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, [sectionIds.join(',')]);

    return activeSection;
  }

  function useScrollRevealObserver() {
    useEffect(() => {
      const observeElements = (observer) => {
        document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
          observer.observe(el);
        });
      };

      if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );

      observeElements(observer);

      const mutationObserver = new MutationObserver(() => observeElements(observer));
      mutationObserver.observe(document.body, { childList: true, subtree: true });

      return () => {
        observer.disconnect();
        mutationObserver.disconnect();
      };
    }, []);
  }

  // Lightweight mouse spotlight tracking on all .bento-card elements
  function useCardSpotlight() {
    useEffect(() => {
      const handlePointerMove = (e) => {
        const card = e.target.closest ? e.target.closest('.bento-card') : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      return () => window.removeEventListener('pointermove', handlePointerMove);
    }, []);
  }

  return {
    useScrolled,
    useScrollProgress,
    useActiveSection,
    useScrollRevealObserver,
    useCardSpotlight,
  };
})();
