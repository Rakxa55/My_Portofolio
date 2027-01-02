export interface ProjectMockupData {
  type:
    | "rfid-feed"
    | "api-console"
    | "learning-path"
    | "container-status"
    | "network-topology"
    | "pcb-diagnostics";
}

export interface ProjectItemData {
  id: number;
  slug: string;
  title: string;
  category: string;
  mockupType: ProjectMockupData["type"];
  mockupLabel: string;
  description: string;
  tags: string[];
  detailDescription: string;
  detailTech: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  details: string[];
}

export interface SkillGroup {
  id: "network" | "software" | "hardware" | "collaboration";
  title: string;
  description: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  priceNote?: string;
  popular?: boolean;
}

export interface FocusArea {
  id: "tkj" | "si" | "iot" | "linux";
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export const profileData = {
  name: "Galih Madu Seno",
  shortLogo: "GMS",
  role: "Mahasiswa D3 Sistem Informasi",
  institution: "Telkom University",
  city: "Karawang, Jawa Barat",
  address: "Pangulah Selatan, Kotabaru, Karawang, Jawa Barat",
  email: "madusenogalih@gmail.com",
  phoneDisplay: "0858-8291-5269",
  phoneHref: "tel:+6285882915269",
  whatsappHref: "https://wa.me/6285882915269",
  availability: "Tersedia untuk proyek & magang",
  roles: [
    "Mahasiswa D3 Sistem Informasi",
    "Jaringan & Administrasi Sistem",
    "Pengembang Web & Integrasi AI",
    "Teknisi IoT & Hardware",
  ],
  heroDescription:
    "Menghubungkan pengalaman praktik jaringan dan administrasi sistem dengan pengembangan web, perangkat IoT, dan pemecahan masalah perangkat keras.",
} as const;

export const statsData: StatItem[] = [
  { value: "1+", label: "Tahun Pengalaman" },
  { value: "7+", label: "Proyek Selesai" },
  { value: "3+", label: "Sertifikasi" },
];

export const focusAreas: FocusArea[] = [
  {
    id: "tkj",
    title: "Teknik Komputer & Jaringan",
    description:
      "Instalasi LAN dan fiber optik, konfigurasi router/switch, troubleshooting jaringan, serta administrasi Windows dan Linux.",
  },
  {
    id: "si",
    title: "Sistem Informasi (Saat Ini)",
    description:
      "Memperluas fondasi teknis ke pengembangan aplikasi web, basis data, analisis sistem, dan manajemen proyek TI di Telkom University.",
  },
  {
    id: "iot",
    title: "IoT & Hardware",
    description:
      "Praktik mikrokontroler, sensor, autentikasi RFID, perbaikan komponen PCB, dan prototipe perangkat IoT untuk kebutuhan nyata.",
  },
  {
    id: "linux",
    title: "Administrasi Linux & Server",
    description:
      "Pengelolaan lingkungan berbasis Debian, Linux Mint, Kali Linux, kontainer Docker, serta layanan jaringan dan keamanan dasar.",
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    company: "PT Sumi Rubber Indonesia",
    role: "Finishing dan Quality Control Produksi",
    period: "Januari – April 2025",
    location: "Karawang, Jawa Barat",
    details: [
      "Mengerjakan proses finishing bola golf sesuai standar kualitas perusahaan.",
      "Mengoperasikan mesin stamping dan packaging dalam kegiatan produksi.",
      "Menjaga konsistensi hasil kerja dan berkoordinasi dengan tim produksi.",
    ],
  },
];

export const projectsData: ProjectItemData[] = [
  {
    id: 0,
    slug: "kosthub",
    title: "Kost Smart (KostHub)",
    category: "IoT & Web",
    mockupType: "rfid-feed",
    mockupLabel: "KostHub",
    description:
      "Prototipe pengelolaan hunian berbasis IoT dengan akses RFID, laporan perawatan via chatbot, dan dashboard penghuni.",
    tags: ["IoT", "RFID", "Chatbot", "Web Dashboard"],
    detailDescription:
      "Prototipe yang menggabungkan pembaca kartu RFID dengan alur autentikasi akses kamar dan gerbang, chatbot untuk laporan kendala dan perawatan, serta dashboard untuk status kamar, log akses, dan administrasi penghuni.",
    detailTech: ["IoT", "RFID", "Chatbot", "Web Dashboard"],
  },
  {
    id: 1,
    slug: "python-ai-web",
    title: "Aplikasi Web Python dengan Integrasi AI",
    category: "Web & AI",
    mockupType: "api-console",
    mockupLabel: "Python AI Web",
    description:
      "Aplikasi web berbasis Python yang menghubungkan antarmuka pengguna dengan Gemini API melalui REST API.",
    tags: ["Python", "Gemini API", "REST API", "Web"],
    detailDescription:
      "Aplikasi web Python yang menghubungkan antarmuka pengguna dengan layanan Gemini API melalui REST API, dengan pengaturan prompt dan pemrosesan respons untuk alur kerja aplikasi.",
    detailTech: ["Python", "Gemini API", "REST API", "Web"],
  },
  {
    id: 2,
    slug: "eduquest",
    title: "EduQuest / ByteStudy",
    category: "Konsep Produk",
    mockupType: "learning-path",
    mockupLabel: "EduQuest",
    description:
      "Konsep asisten belajar yang memetakan pemahaman dasar Kalkulus dan menyarankan jalur belajar mandiri untuk Hackathon Indonesia 2045.",
    tags: ["Education", "AI Concept", "Product Design"],
    detailDescription:
      "Konsep produk asisten belajar yang memetakan pemahaman dasar Kalkulus dan menyarankan jalur belajar mandiri, dikembangkan untuk Hackathon Indonesia 2045.",
    detailTech: ["Education", "AI Concept", "Product Design"],
  },
  {
    id: 3,
    slug: "odoo-linux-lab",
    title: "Lab Odoo CRM dan Linux",
    category: "Sistem & Server",
    mockupType: "container-status",
    mockupLabel: "Odoo Lab",
    description:
      "Eksplorasi sistem enterprise Odoo CRM dan administrasi Linux (Debian, Linux Mint, Kali Linux) termasuk Docker.",
    tags: ["Odoo CRM", "Linux", "Docker"],
    detailDescription:
      "Latihan alur CRM Odoo dan administrasi beberapa distribusi Linux, termasuk penggunaan Docker untuk memisahkan layanan dan lingkungan pengembangan.",
    detailTech: ["Odoo CRM", "Linux", "Docker"],
  },
  {
    id: 4,
    slug: "network-setup",
    title: "Instalasi Infrastruktur Jaringan",
    category: "Jaringan",
    mockupType: "network-topology",
    mockupLabel: "Network Setup",
    description:
      "Praktik pembuatan kabel LAN standar T568B, instalasi fiber optik, konfigurasi perangkat jaringan, dan troubleshooting konektivitas.",
    tags: ["LAN T568B", "Fiber Optic", "Networking"],
    detailDescription:
      "Praktik pembuatan dan pengujian kabel straight-through serta crossover sesuai standar T568B, pemasangan jalur fiber optik, dan konfigurasi perangkat jaringan.",
    detailTech: ["LAN T568B", "Fiber Optic", "Networking"],
  },
  {
    id: 5,
    slug: "mobile-repair",
    title: "Perbaikan Perangkat Mobile",
    category: "Hardware",
    mockupType: "pcb-diagnostics",
    mockupLabel: "Mobile Repair",
    description:
      "Praktik perbaikan komponen PCB smartphone termasuk jack audio, mikrofon, dan port USB melalui Samsung Tech Institute.",
    tags: ["PCB Repair", "Hardware", "Samsung Tech Institute"],
    detailDescription:
      "Praktik perbaikan komponen PCB smartphone, termasuk audio jack, mikrofon, dan port USB, mengikuti prosedur keselamatan kerja elektronik dan penyolderan presisi.",
    detailTech: ["PCB Repair", "Hardware", "Samsung Tech Institute"],
  },
];

export const skillGroupsData: SkillGroup[] = [
  {
    id: "network",
    title: "Jaringan dan Sistem",
    description:
      "Instalasi LAN dan fiber optik, troubleshooting jaringan, konfigurasi perangkat, dan administrasi sistem.",
    tags: [
      "LAN/WAN",
      "Fiber Optik",
      "Windows",
      "Debian",
      "Linux Mint",
      "Kali Linux",
      "cPanel",
    ],
  },
  {
    id: "software",
    title: "Perangkat Lunak dan Data",
    description:
      "Pengembangan web, integrasi AI, basis data, dan aplikasi desktop sederhana.",
    tags: [
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "C++ Dasar",
      "Gemini API",
      "Odoo CRM",
      "Basis Data",
    ],
  },
  {
    id: "hardware",
    title: "Perangkat Keras",
    description:
      "Troubleshooting hardware, perbaikan PCB, IoT, RFID, dan pemeliharaan perangkat mobile.",
    tags: ["Troubleshooting", "Perbaikan PCB", "IoT", "RFID", "Docker"],
  },
  {
    id: "collaboration",
    title: "Kolaborasi dan Bahasa",
    description:
      "Pemecahan masalah, kerja tim, komunikasi, dan adaptabilitas dalam lingkungan produksi.",
    tags: [
      "Pemecahan Masalah",
      "Kerja Tim",
      "Komunikasi",
      "Adaptabilitas",
      "Bahasa Indonesia",
      "Bahasa Inggris",
    ],
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot & Virtual Assistant",
    description:
      "Membangun chatbot cerdas yang terintegrasi dengan website Anda — customer support 24/7, lead qualification, dan automated FAQ dengan konteks bisnis.",
    icon: "MessageSquare",
    features: [
      "Integrasi LLM (OpenAI, Gemini, Anthropic)",
      "Knowledge base custom dari dokumen Anda",
      "Multi-channel: Web, WhatsApp, Telegram",
      "Analytics & conversation insights",
      "Human handoff seamless",
    ],
    priceNote: "Mulai dari Rp 3.500.000",
    popular: true,
  },
  {
    id: "ai-workflow",
    title: "AI Workflow Automation",
    description:
      "Otomatisasi proses bisnis dengan AI — document processing, data extraction, content generation, dan decision support yang terintegrasi ke sistem existing.",
    icon: "Zap",
    features: [
      "RAG (Retrieval-Augmented Generation) pipeline",
      "Document AI: PDF, Excel, Image parsing",
      "Custom AI agents untuk tugas spesifik",
      "Integrasi n8n, Make, Zapier, API custom",
      "Scheduled & event-driven automation",
    ],
    priceNote: "Mulai dari Rp 5.000.000",
  },
  {
    id: "ai-search",
    title: "Semantic Search & RAG Systems",
    description:
      "Membangun sistem pencarian cerdas yang memahami maksud user — vector search, hybrid retrieval, dan generative answers dari knowledge base internal.",
    icon: "Search",
    features: [
      "Vector database (Pinecone, Weaviate, Qdrant)",
      "Embedding models optimized untuk bahasa Indonesia",
      "Hybrid search: keyword + semantic",
      "Citation & source tracking",
      "Real-time indexing pipeline",
    ],
    priceNote: "Mulai dari Rp 4.000.000",
  },
  {
    id: "ai-content",
    title: "AI Content & Personalization Engine",
    description:
      "Generasi konten otomatis dan personalisasi dinamis — product descriptions, marketing copy, email campaigns, dan recommendation engine.",
    icon: "PenTool",
    features: [
      "Brand voice training & style guide",
      "Multi-language content generation",
      "A/B testing framework built-in",
      "Personalization rules engine",
      "CMS integration (WordPress, Strapi, headless)",
    ],
    priceNote: "Mulai dari Rp 3.000.000",
  },
  {
    id: "ai-integration",
    title: "Custom AI API Integration",
    description:
      "Integrasi model AI ke aplikasi/web Anda — fine-tuning, function calling, structured output, dan deployment production-ready dengan monitoring.",
    icon: "Cpu",
    features: [
      "REST/GraphQL API wrapper untuk model AI",
      "Function calling & tool use patterns",
      "Structured output (JSON Schema, Zod)",
      "Rate limiting, caching, cost optimization",
      "Observability: logging, tracing, evals",
    ],
    priceNote: "Mulai dari Rp 4.500.000",
  },
  {
    id: "ai-prototype",
    title: "AI MVP & Prototype Cepat",
    description:
      "Validasi ide AI dalam minggu, bukan bulan — proof-of-concept, interactive demo, dan technical feasibility untuk stakeholder buy-in.",
    icon: "Rocket",
    features: [
      "Rapid prototyping 1-2 minggu",
      "Interactive demo deployable (Vercel, Railway)",
      "Technical architecture document",
      "Cost & latency estimation",
      "Roadmap ke production",
    ],
    priceNote: "Mulai dari Rp 2.500.000",
  },
];
