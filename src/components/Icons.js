// Lucide icon bridge (with resilient SVG fallbacks) + crisp brand logos

window.PortfolioIcons = (() => {
  const html = htm.bind(React.createElement);
  const { useRef, useEffect } = React;

  // Minimal Lucide-compatible fallback SVG paths for all icons used across sections
  const FALLBACK_PATHS = {
    Terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    ArrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    ArrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    Menu: '<line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/>',
    X: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    MessageSquare: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    Code2: '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    User: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    Layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    MapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    GraduationCap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    Compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    Globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    Palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    Sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    Cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    FolderGit2: '<path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><path d="M18 19c-2.8 0-5-2.2-5-5v8"/><circle cx="20" cy="19" r="2"/>',
    Cross: '<path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/>',
    Zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    LayoutGrid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    ExternalLink: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    Info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    Github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    Instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    Briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    Users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    Send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    Mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    Copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    Check: '<path d="M20 6 9 17l-5-5"/>',
    ChevronUp: '<path d="m18 15-6-6-6 6"/>',
    Megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    Building2: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    Handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    Award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    Calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    Hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
    ZoomIn: '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
    ZoomOut: '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="8" x2="14" y1="11" y2="11"/>',
    Image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    Upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    ChevronLeft: '<path d="m15 18-6-6 6-6"/>',
    ChevronRight: '<path d="m9 18 6-6-6-6"/>',
    ChevronDown: '<path d="m6 9 6 6 6-6"/>',
  };

  function LucideIcon({ name, size = 20, className = '', strokeWidth = 1.9 }) {
    const containerRef = useRef(null);

    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;

      if (window.lucide && window.lucide.icons && window.lucide.icons[name] && typeof window.lucide.createElement === 'function') {
        try {
          const svg = window.lucide.createElement(window.lucide.icons[name]);
          if (svg) {
            svg.setAttribute('width', String(size));
            svg.setAttribute('height', String(size));
            svg.setAttribute('stroke-width', String(strokeWidth));
            el.innerHTML = '';
            el.appendChild(svg);
            return;
          }
        } catch (_e) {
          // Fall back to inline SVG below
        }
      }

      const fallback = FALLBACK_PATHS[name] || FALLBACK_PATHS.Code2;
      el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${fallback}</svg>`;
    }, [name, size, strokeWidth]);

    return html`
      <span
        ref=${containerRef}
        className=${`inline-flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      />
    `;
  }

  function TechLogo({ iconKey, className = 'w-9 h-9' }) {
    switch (iconKey) {
      case 'html':
        return html`
          <svg viewBox="0 0 128 128" className=${className} aria-hidden="true">
            <path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
            <path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
            <path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z" />
            <path fill="#FFF" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z" />
          </svg>
        `;
      case 'css':
        return html`
          <svg viewBox="0 0 128 128" className=${className} aria-hidden="true">
            <path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543z" />
            <path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16z" />
            <path fill="#FFF" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95z" />
            <path fill="#EBEBEB" d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018z" />
            <path fill="#FFF" d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881z" />
            <path fill="#EBEBEB" d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711z" />
          </svg>
        `;
      case 'javascript':
        return html`
          <svg viewBox="0 0 128 128" className=${className} aria-hidden="true">
            <rect width="112" height="112" x="8" y="8" rx="18" fill="#F7DF1E" />
            <path
              fill="#080D1A"
              d="M78.7 95.8c2.6 4.2 5.9 7.3 11.8 7.3 5 0 8.1-2.5 8.1-5.9 0-4.1-3.3-5.6-8.8-8l-3-1.3c-8.7-3.7-14.5-8.4-14.5-18.2 0-9.1 6.9-16 17.7-16 7.7 0 13.2 2.7 17.2 9.7l-9.4 6c-2.1-3.7-4.3-5.2-7.8-5.2-3.5 0-5.8 2.2-5.8 5.2 0 3.6 2.3 5.1 7.5 7.3l3 1.3c10.3 4.4 16 8.9 16 19 0 10.9-8.6 16.9-20.1 16.9-11.2 0-18.5-5.4-22-12.4zm-37 .9c1.9 3.4 3.7 6.3 7.9 6.3 4 0 6.5-1.6 6.5-7.7V53.6h12.2v41.9c0 12.7-7.4 18.5-18.3 18.5-9.8 0-15.5-5.1-18.4-11.2z"
            />
          </svg>
        `;
      case 'php':
        return html`
          <svg viewBox="0 0 128 128" className=${className} aria-hidden="true">
            <ellipse cx="64" cy="64" rx="60" ry="34" fill="#777BB3" />
            <ellipse cx="64" cy="64" rx="54" ry="29" fill="none" stroke="#E2E8F0" strokeWidth="2.2" opacity="0.45" />
            <text
              x="64"
              y="74"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Inter, sans-serif"
              fontWeight="800"
              fontSize="36"
              letterSpacing="-1"
            >
              php
            </text>
          </svg>
        `;
      case 'python':
        return html`
          <svg viewBox="0 0 128 128" className=${className} aria-hidden="true">
            <defs>
              <linearGradient id="pyBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#387EB8" />
                <stop offset="100%" stopColor="#366994" />
              </linearGradient>
              <linearGradient id="pyYellow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFE052" />
                <stop offset="100%" stopColor="#FFC331" />
              </linearGradient>
            </defs>
            <path
              fill="url(#pyBlue)"
              d="M63.4 12c-26 0-24.4 11.3-24.4 11.3l.1 11.7h24.8v3.5H29.2S12 36.6 12 63.1s15.1 25.5 15.1 25.5h9V76.3s-.5-15.1 14.8-15.1h25.4s14.3.2 14.3-13.8V26.1S92.7 12 63.4 12zM49.5 20.1a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"
            />
            <path
              fill="url(#pyYellow)"
              d="M64.6 116c26 0 24.4-11.3 24.4-11.3l-.1-11.7H64.1v-3.5h34.7S116 91.4 116 64.9s-15.1-25.5-15.1-25.5h-9v12.3s.5 15.1-14.8 15.1H51.7s-14.3-.2-14.3 13.8v21.3S35.3 116 64.6 116zm13.9-8.1a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"
            />
          </svg>
        `;
      case 'mysql':
        return html`
          <svg viewBox="0 0 128 128" className=${className} aria-hidden="true">
            <rect x="14" y="18" width="100" height="92" rx="18" fill="#0F2942" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="3" />
            <ellipse cx="64" cy="42" rx="30" ry="10" fill="#0EA5E9" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="3" />
            <path d="M34 42v20c0 5.5 13.4 10 30 10s30-4.5 30-10V42" fill="none" stroke="#38BDF8" strokeWidth="3" />
            <path d="M34 62v20c0 5.5 13.4 10 30 10s30-4.5 30-10V62" fill="none" stroke="#F59E0B" strokeWidth="3" />
            <text
              x="64"
              y="104"
              textAnchor="middle"
              fill="#F8FAFC"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
              fontSize="13"
            >
              MySQL
            </text>
          </svg>
        `;
      default:
        return html`<${LucideIcon} name="Code2" size=${28} className="text-blue-400" />`;
    }
  }

  function SocialBrandIcon({ iconKey, className = 'w-5 h-5' }) {
    switch (iconKey) {
      case 'instagram':
        return html`<${LucideIcon} name="Instagram" size=${20} className=${className} />`;
      case 'github':
        return html`<${LucideIcon} name="Github" size=${20} className=${className} />`;
      case 'tiktok':
        return html`
          <svg viewBox="0 0 24 24" fill="currentColor" className=${className} aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
          </svg>
        `;
      default:
        return html`<${LucideIcon} name="Globe" size=${20} className=${className} />`;
    }
  }

  return { LucideIcon, TechLogo, SocialBrandIcon };
})();
