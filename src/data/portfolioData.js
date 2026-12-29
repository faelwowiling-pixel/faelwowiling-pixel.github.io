// Centralized portfolio data for Rafael Laurent Wowiling
// Placeholder values (photo, email, project links) are clearly marked for easy replacement.

window.PORTFOLIO_DATA = {
  brand: 'Rafael.dev',
  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ],
  hero: {
    greeting: "HELLO, I'M",
    name: 'Rafael Laurent Wowiling',
    role: 'Informatics Engineering Student',
    description: 'Building digital experiences through code, creativity, and innovation.',
    // Profile photo path
    profileImagePlaceholder: 'assets/profile.jpg',
  },
  about: {
    profileCard: {
      name: 'Rafael Laurent Wowiling',
      status: 'Mahasiswa Aktif • S1 Teknik Informatika',
      university: 'Institut Teknologi PLN',
    },
    aboutCard: {
      title: 'About Me',
      summary:
        'Seorang mahasiswa Teknik Informatika di Institut Teknologi PLN yang memiliki ketertarikan kuat pada pengembangan perangkat lunak dan solusi web modern. Berfokus pada pembuatan antarmuka yang bersih, fungsional, dan pengalaman pengguna yang intuitif melalui perpaduan kode, kreativitas, dan inovasi.',
    },
    educationCard: {
      degree: 'S1 Teknik Informatika',
      institution: 'Institut Teknologi PLN',
      label: 'Education',
    },
    interests: [
      { name: 'Web Development', icon: 'Globe' },
      { name: 'Software Engineering', icon: 'Code2' },
      { name: 'UI/UX Design', icon: 'Palette' },
      { name: 'Artificial Intelligence', icon: 'Sparkles' },
    ],
  },
  skills: [
    {
      name: 'HTML',
      category: 'Frontend Markup',
      description: 'Struktur semantik web yang rapi dan aksesibel.',
      accent: 'from-orange-500/20 to-red-500/10',
      borderHover: 'hover:border-orange-500/40',
      iconKey: 'html',
    },
    {
      name: 'CSS',
      category: 'Styling & Layout',
      description: 'Desain responsif, grid modern, dan animasi antarmuka.',
      accent: 'from-blue-500/20 to-cyan-500/10',
      borderHover: 'hover:border-blue-500/40',
      iconKey: 'css',
    },
    {
      name: 'JavaScript',
      category: 'Interactive Logic',
      description: 'Interaktivitas dinamis dan logika aplikasi web modern.',
      accent: 'from-yellow-400/20 to-amber-500/10',
      borderHover: 'hover:border-yellow-400/40',
      iconKey: 'javascript',
    },
    {
      name: 'PHP',
      category: 'Backend Scripting',
      description: 'Pengembangan server-side dan integrasi sistem web.',
      accent: 'from-indigo-400/20 to-purple-500/10',
      borderHover: 'hover:border-indigo-400/40',
      iconKey: 'php',
    },
    {
      name: 'Python',
      category: 'General Purpose & AI',
      description: 'Pemrograman serbaguna, otomasi, dan eksplorasi AI.',
      accent: 'from-sky-500/20 to-yellow-400/10',
      borderHover: 'hover:border-sky-400/40',
      iconKey: 'python',
    },
    {
      name: 'MySQL',
      category: 'Relational Database',
      description: 'Perancangan skema dan pengelolaan basis data terstruktur.',
      accent: 'from-cyan-500/20 to-blue-600/10',
      borderHover: 'hover:border-cyan-400/40',
      iconKey: 'mysql',
    },
  ],
  projects: [
    {
      id: 'pharmatrack',
      title: 'PharmaTrack',
      subtitle: 'Manajemen Stok, Penjualan & Piutang Obat',
      description:
        'Website manajemen apotek untuk pengelolaan stok obat, pencatatan penjualan, serta pemantauan piutang obat secara terstruktur dan efisien.',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      featured: true,
      mockupType: 'pharmatrack',
      liveUrl: 'https://pharmatrack-red.vercel.app/',
      repoUrl: 'https://github.com/faelwowiling-pixel',
      isPlaceholderLink: false,
    },
    {
      id: 'energyfy',
      title: 'Energyfy',
      subtitle: 'Peta, Edukasi, dan Konsultasi Energi Terbarukan',
      description:
        'Platform web peta, edukasi, dan konsultasi seputar Energi Baru Terbarukan (EBT) untuk menyampaikan informasi berkelanjutan dengan antarmuka modern yang mudah diakses.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
      featured: false,
      mockupType: 'energyfy',
      liveUrl: 'https://faelwowiling-pixel.github.io/PROJECT_PEMROGRAMANWEB/',
      repoUrl: 'https://github.com/faelwowiling-pixel/PROJECT_PEMROGRAMANWEB',
      isPlaceholderLink: false,
    },
    {
      id: 'portfolio',
      title: 'Personal Portfolio',
      subtitle: 'Website Personal Branding',
      description:
        'Website personal branding dengan konsep Dark Developer & Bento Grid untuk menampilkan profil, keahlian teknis, proyek, dan pengalaman organisasi secara profesional.',
      technologies: ['React', 'Tailwind CSS', 'JavaScript', 'Lucide Icons'],
      featured: false,
      mockupType: 'portfolio',
      liveUrl: 'https://faelwowiling-pixel.github.io/',
      repoUrl: 'https://github.com/faelwowiling-pixel/faelwowiling-pixel.github.io',
      isPlaceholderLink: false,
    },
  ],
  experience: [
    {
      role: 'Student Worker – Bagian Hubungan Masyarakat dan Stakeholder ITPLN',
      position: 'Student Worker',
      department: 'Hubungan Masyarakat dan Stakeholder',
      organization: 'Institut Teknologi PLN (ITPLN)',
      type: 'Work Experience',
      period: 'Periode: Placeholder (Segera diperbarui)',
      icon: 'Megaphone',
      description:
        'Mendukung operasional Bagian Hubungan Masyarakat dan Stakeholder ITPLN dalam aktivitas komunikasi institusi, public relations, serta koordinasi dan pengelolaan hubungan dengan pemangku kepentingan.',
      highlights: ['Public Relations', 'Stakeholder Management', 'Komunikasi Institusi'],
      current: true,
    },
    {
      role: 'Kepala Departemen Media & Komunikasi',
      organization: 'KMK Salve Regina ITPLN',
      type: 'Leadership Role',
      icon: 'Users',
      description:
        'Memimpin koordinasi strategi media, publikasi informasi, serta pengelolaan identitas visual dan komunikasi organisasi di lingkungan KMK Salve Regina ITPLN.',
      highlights: ['Manajemen Tim Media', 'Strategi Publikasi', 'Komunikasi Organisasi'],
      current: true,
    },
    {
      role: 'Anggota Departemen Media & Komunikasi',
      organization: 'KMK Salve Regina ITPLN',
      type: 'Organization Member',
      icon: 'Users',
      description:
        'Berkontribusi dalam pembuatan konten kreatif, dokumentasi kegiatan, serta penyampaian informasi visual untuk mendukung berbagai program kerja KMK Salve Regina ITPLN.',
      highlights: ['Konten Kreatif', 'Dokumentasi', 'Publikasi Digital'],
      current: false,
    },
  ],
  certificatesSection: {
    title: 'Certificates & Learning Journey',
    subtitle:
      'Continuous learning, growing knowledge, and building new skills through certifications and professional development.',
  },
  // Replace image with your certificate image path, e.g. 'assets/certificates/cert-1.jpg'
  certificates: [
    {
      id: 'cert-deep-learning-2026',
      title: 'Workshop Decoding Deep Learning: From Neurons to Predictions',
      issuer: 'Asisten Laboratorium Komputer - Fakultas Telematika Energi (FTEN) ITPLN',
      date: '29 November 2026',
      issueDateSort: '2026-11-29',
      credentialId: '019/WS-01/ES/11/2026',
      description:
        'Mempelajari konsep fundamental Deep Learning mulai dari cara kerja neuron hingga membangun model prediksi melalui pendekatan jaringan saraf tiruan.',
      image: 'assets/certificates/cert-deep-learning-2026.png',
    },
    {
      id: 'cert-ml-tips-2026',
      title: 'Tips dan Trik Meningkatkan Kompetensi Bidang Machine Learning Gratis',
      issuer: 'LSP Teknologi Rekayasa dan Informatika & Fakultas Telematika Energi (FTEN) ITPLN',
      date: '22 Juli 2026',
      issueDateSort: '2026-07-22',
      credentialId: '2026/5282/80104',
      description:
        'Mempelajari strategi praktis dan jalur pembelajaran efektif untuk mengasah kompetensi teknis di bidang Machine Learning secara mandiri.',
      image: 'assets/certificates/cert-ml-tips-2026.png',
    },
    {
      id: 'cert-himasi-2026',
      title: 'Seminar Nasional HIMASI 2026: Transformasi Cerdas dan Strategi Green Industry melalui Agentic AI',
      issuer: 'Himpunan Mahasiswa Sistem Informasi (HIMASI) - FTEN ITPLN',
      date: '19 Mei 2026',
      issueDateSort: '2026-05-19',
      credentialId: '0149.372/SER/2/A09/05/2026',
      description:
        'Mendalami penerapan Agentic AI dalam mendorong transformasi digital yang cerdas serta strategi keberlanjutan (Green Industry).',
      image: 'assets/certificates/cert-himasi-2026.png',
    },
    {
      id: 'cert-ai-agent-2025',
      title: 'Build Your First AI Agent: Automation for Personal & Tech Freelancer',
      issuer: 'Laboratorium Software Architecture & Quality - FTEN ITPLN',
      date: '22 November 2025',
      issueDateSort: '2025-11-22',
      credentialId: 'WS06/SAQ-HS-07/22/2025',
      description:
        'Merancang dan membangun AI Agent pertama untuk mengotomatisasi alur kerja produktivitas personal maupun kebutuhan proyek tech freelancer.',
      image: 'assets/certificates/cert-ai-agent-2025.png',
    },
    {
      id: 'cert-tableau-2025',
      title: 'Tableau for Smarter Decisions',
      issuer: 'Zenith Academy (PT Solusi Digital Kreasindo, ITPLN, ASUS, & AGRES.ID)',
      date: '17 November 2025',
      issueDateSort: '2025-11-17',
      credentialId: null,
      description:
        'Mengolah dan memvisualisasikan data menggunakan Tableau untuk menghasilkan insight bisnis yang akurat guna mendukung pengambilan keputusan berbasis data.',
      image: 'assets/certificates/cert-tableau-2025.jpeg',
    },
    {
      id: 'cert-ldkm-2025',
      title: 'Latihan Dasar Kepemimpinan Mahasiswa (LDKM) VIRETA 2025',
      issuer: 'Fakultas Telematika Energi (FTEN) - Institut Teknologi PLN',
      date: 'Agustus 2025',
      issueDateSort: '2025-08-01',
      credentialId: '0202/63/SER/4/D0/08/2025',
      description:
        'Mengikuti pelatihan kepemimpinan, manajemen organisasi, kerja sama tim, dan pembentukan karakter tangguh dengan prinsip "Lead with Vision, Act with Purpose".',
      image: 'assets/certificates/cert-ldkm-2025.png',
    },
    {
      id: 'cert-networking-2025',
      title: 'Strategi Membangun Jaringan Profesional Yang Kuat',
      issuer: 'Laboratorium Embedded System & Computer Network - FTEN ITPLN',
      date: '13 Juli 2025',
      issueDateSort: '2025-07-13',
      credentialId: '048/ES-WB02/06/2025',
      description:
        'Mempelajari teknik membangun personal branding dan memperluas relasi profesional yang relevan untuk kesiapan karier di industri teknologi.',
      image: 'assets/certificates/cert-networking-2025.png',
    },
    {
      id: 'cert-portfolio-2025',
      title: 'Craft an Epic Portfolio',
      issuer: 'Multimedia Laboratory - FTEN ITPLN',
      date: '18 Mei 2025',
      issueDateSort: '2025-05-18',
      credentialId: 'NO.82/SK/MULTI/GENAP/V/2025',
      description:
        'Menguasai prinsip kurasi karya, struktur penyajian visual, dan storytelling dalam menyusun portofolio digital yang menarik dan profesional.',
      image: 'assets/certificates/cert-portfolio-2025.png',
    },
    {
      id: 'cert-mos-excel-2025',
      title: 'Microsoft Office Specialist: Excel 2019 Associate',
      issuer: 'Microsoft (Certiport)',
      date: '26 Februari 2025',
      issueDateSort: '2025-02-26',
      credentialId: 'wLEJ9-FasQ',
      description:
        'Tersertifikasi sebagai Microsoft Office Specialist (MOS) Excel 2019 Associate dalam pengelolaan spreadsheet, rumus, analisis data, dan visualisasi tabel secara profesional.',
      image: 'assets/certificates/cert-mos-excel-2025.png',
    },
    {
      id: 'cert-dqlab-freeclass-2024',
      title: 'Certificate of Appreciation: FREECLASS DQLab',
      issuer: 'DQLab (Xeratic, UMN & Fakultas Telematika Energi ITPLN)',
      date: '4 Oktober 2024',
      issueDateSort: '2024-10-04',
      credentialId: null,
      description:
        'Mengikuti program pelatihan FREECLASS DQLab (30 September – 4 Oktober 2024) sebagai pengenalan praktik pengolahan data dan dasar-dasar Data Science.',
      image: 'assets/certificates/cert-dqlab-freeclass-2024.png',
    },
    {
      id: 'cert-dqlab-ai-2024',
      title: 'Guide to Learn R with AI at DQLab',
      issuer: 'DQLab (Xeratic & UMN)',
      date: '2 Oktober 2024',
      issueDateSort: '2024-10-02',
      credentialId: 'DQLABAI002SVTBNW',
      description:
        'Memanfaatkan bantuan kecerdasan buatan (AI) untuk mempercepat proses penulisan kode, debugging, dan analisis data menggunakan bahasa pemrograman R.',
      image: 'assets/certificates/cert-dqlab-ai-2024.png',
    },
    {
      id: 'cert-dqlab-intro-2024',
      title: 'Introduction to Data Science with R',
      issuer: 'DQLab (Xeratic & UMN)',
      date: '2 Oktober 2024',
      issueDateSort: '2024-10-02',
      credentialId: 'DQLABBGINROFAECF',
      description:
        'Memahami konsep dasar Data Science, alur kerja pengolahan data, serta penerapan bahasa R dalam eksplorasi data awal.',
      image: 'assets/certificates/cert-dqlab-intro-2024.png',
    },
    {
      id: 'cert-dqlab-fund-2024',
      title: 'R Fundamental for Data Science',
      issuer: 'DQLab (Xeratic & UMN)',
      date: '2 Oktober 2024',
      issueDateSort: '2024-10-02',
      credentialId: 'DQLABINTR1DTAJMI',
      description:
        'Menguasai sintaks dasar, struktur data (vector, list, data frame), serta manipulasi data fundamental dalam pemrograman R.',
      image: 'assets/certificates/cert-dqlab-fund-2024.png',
    },
  ],
  contact: {
    headline: "Let's Build Something Great Together.",
    subheadline:
      'Terbuka untuk kolaborasi proyek, diskusi teknologi, maupun peluang pengembangan diri di bidang software engineering dan web development.',
    emailPlaceholder: 'faelwowiling3006@gmail.com',
    socials: [
      {
        name: 'Instagram',
        handle: '@faellaurentt_',
        url: 'https://www.instagram.com/faellaurentt_/',
        iconKey: 'instagram',
        description: 'Ikuti keseharian dan update kreatif saya.',
      },
      {
        name: 'TikTok',
        handle: '@yee_1205',
        url: 'https://www.tiktok.com/@yee_1205',
        iconKey: 'tiktok',
        description: 'Lihat konten singkat dan aktivitas terbaru.',
      },
      {
        name: 'GitHub',
        handle: 'faelwowiling-pixel',
        url: 'https://github.com/faelwowiling-pixel',
        iconKey: 'github',
        description: 'Jelajahi repositori dan eksperimen kode saya.',
      },
    ],
  },
};
