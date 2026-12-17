/* ==========================================
   PORTFOLIO DATA (js/data.js)
   Separation of concerns: Content is completely isolated from DOM logic.
   ========================================== */

export const portfolioData = {
  profile: {
    name: "Fernanda Rifky Syahrial",
    role: "Full-Stack Web • Mobile • Machine Learning Engineer",
    location: "Madiun, Jawa Timur, Indonesia (Global Remote)",
    status: "Available for Select Contracts",
    avatar: "./images/ferasik.jpeg",
    portrait: "./images/ferasik.jpeg"
  },

  techStack: {
    backendWeb: ["Laravel", "Node.js", "Next.js", "Flask", "TypeScript", "PostgreSQL"],
    mobile: ["Android Studio", "Flutter", "React Native", "Kotlin"],
    aiData: ["CNN", "Random Forest", "AHP-TOPSIS", "Python", "TensorFlow", "Scikit-Learn"]
  },

  projects: [
    {
      id: "project-1",
      title: "Coming Soon",
      category: "web",
      year: "2026",
      summary: "Stay Tuned Guys.",
      tags: ["Next.js", "Node.js", "PostgreSQL", "Tailwind"],
      metrics: "50k+ Concurrency • 42ms Latency",
      challenge: "Optimizing multi-tenant database queries and implementing zero-downtime microservice synchronization across international edge servers.",
      solution: "Engineered robust connection pooling with Prisma, Redis caching layers, and asynchronous event-driven architecture using WebSockets.",
      github: "null",
      demo: "null"
    },
    {
      id: "project-2",
      title: "Coming Soon",
      category: "mobile",
      year: "2025",
      summary: "Stay tuned Guys.",
      tags: ["Flutter", "Android Studio", "Kotlin", "SQLite"],
      metrics: "4.9★ Rating • 100k+ Downloads",
      challenge: "Synchronizing complex local SQLite state seamlessly with remote REST and GraphQL APIs under intermittent network connectivity.",
      solution: "Implemented an optimistic offline queueing mechanism with automatic background sync and conflict resolution strategies.",
      github: "null",
      demo: "null"
    },
    {
      id: "project-3",
      title: "Coming Soon",
      category: "ai",
      year: "2025",
      summary: "Stay tuned Guys.",
      tags: ["CNN", "Python", "Flask", "TensorFlow"],
      metrics: "98.4% Accuracy • Real-time Inference",
      challenge: "Reducing model inference latency on resource-constrained edge hardware without sacrificing diagnostic accuracy.",
      solution: "Applied model quantization and pruning techniques, coupled with optimized multi-threaded Python Flask endpoints.",
      github: "null",
      demo: "null"
    },
    {
      id: "project-4",
      title: "Coming Soon",
      category: "ai",
      year: "2024",
      summary: "Stay Tuned Guys.",
      tags: ["AHP-TOPSIS", "Random Forest", "Laravel", "Python"],
      metrics: "Automated 400+ Vendor Audits",
      challenge: "Synthesizing qualitative expert weighting with quantitative financial indicators into a unified scoring matrix.",
      solution: "Developed an interactive Laravel dashboard backed by Python computational scripts executing vectorized numpy calculations.",
      github: "null",
      demo: "null"
    }
  ],

  experience: [
    {
      period: "2016 — 2019",
      role: "Siswa SMP",
      company: "SMP Negeri 01 Dolopo",
      desc: "Menyelesaikan pendidikan tingkat menengah pertama dengan fokus pada prestasi akademik, matematika, dan Seni budaya."
    },
    {
      period: "2019 — 2022",
      role: "Siswa SMK - Teknik Komputer Dan Jaringan",
      company: "SMK Negeri 01 Kebonsari",
      desc: "Mempelajari dasar-dasar Jaringan, Mengkriping Kabel Fiber Optik, dan juga konfigurasi Router."
    },
    {
      period: "2023 — PRESENT",
      role: "Mahasiswa S1 - Teknik Informatika",
      company: "Universitas Muhammadiyah Ponorogo",
      desc: "Sedang menempuh pendidikan tinggi di bidang Rekayasa Perangkat Lunak, Algoritma Lanjut, Sistem Kecerdasan Buatan, dan Arsitektur Cloud."
    }
  ],

  certifications: [
    {
      id: "cert-1",
      title: "Seritifikat bukti kehadiran pelatihan IDCAMP",
      issuer: "Dicoding Indonesia",
      year: "2025",
      description: "Bukti kehadiran dalam pelatihan intensif tentang pengembangan aplikasi web dan teknologi modern.",
      pdf: "./images/certificates/fernandadicoding.pdf",
      credentialUrl: "https://dicoding.com"
    },
    {
      id: "cert-2",
      title: "Student lecel credential for completing the Junior Cybersecurity",
      issuer: "Cisco Systems, Inc.",
      year: "2025",
      description: "Pelatihan dan sertifikasi lanjutan dalam perancangan sistem keamanan jaringan, manajemen risiko, dan mitigasi ancaman siber.",
      pdf: "./images/certificates/fernandacisco.pdf",
      credentialUrl: "https://www.cisco.com/"
    },
    {
      id: "cert-3",
      title: "Comming Soon",
      issuer: "-",
      year: "2026",
      description: "-",
      pdf: "-",
      credentialUrl: "-"
    }
  ]
};
