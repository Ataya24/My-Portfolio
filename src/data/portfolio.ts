export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export type Project = {
  id: string;
  title: string;
  description: string;
  tools: string[];
  screenshots: { label: string; src: string }[];
};

export type EducationItem = {
  id: string;
  institution: string;
  degree?: string;
  location: string;
  period: string;
  bullets: string[];
};

export type ExperienceItem = {
  id: string;
  title: string;
  org?: string;
  period: string;
  bullets: string[];
};

export type Achievement = {
  id: string;
  title: string;
  year?: string;
  description?: string;
  image?: string;
};

export const profile = {
  name: "Ataya Nafis Rizqulah",
  title: "Front End Enthusiast | Website Developer | Desktop Application Developer",
  tagline:
    "Menciptakan solusi aplikasi yang responsif dengan desain yang bersih dan fungsionalitas yang andal.",
  about:
    "Saya mengembangkan aplikasi web dan desktop, termasuk sistem internal perusahaan, website company profile, dan website sekolah. Di sisi web, saya bekerja dengan Laravel, React, Next.js, Node.js, TypeScript, JavaScript, Tailwind CSS, dan Bootstrap. Untuk aplikasi desktop, saya menggunakan Visual Basic (VB.NET) dan C#, dengan MySQL dan Microsoft SQL Server sebagai basis data. Dalam pengerjaan sehari-hari, saya juga menggunakan Git, Figma, dan Ms Office untuk kolaborasi dan dokumentasi.\n\nSelama magang sebagai Software Developer Intern di PT TEKNOPRO SUKSES PERSADA (Juli hingga Oktober 2025), saya membangun sistem pelacakan proyek, pengadaan, pemesanan, serta website company profile. Sebelumnya, saya berperan sebagai Front End Developer di SM Dev Creative dan ikut merombak website resmi SMK Telekomunikasi Telesandi Bekasi. Di luar pengembangan perangkat lunak, saya aktif sebagai Pengajar dan Wakil Ketua English Club SMK Telekomunikasi Telesandi, serta meraih Juara 2 Front End Dev Competition kategori SMA/K pada ITecno Cup 2025.",
  email: "atayanafisrizqulah@gmail.com",
  photo: "/Me_.webp",
  socials: {
    instagram: "https://www.instagram.com/taynfsrzqlh/",
    discord: "https://discord.com/users/a.n.r",
    linkedin: "https://www.linkedin.com/in/ataya-nafis-rizqulah/",
    github: "https://github.com/Ataya24",
  },
} as const;

export const projects: Project[] = [
  {
    id: "project-2",
    title: "System Integration Tracker",
    description:
      "Website Integration Tracker App yang bertujuan untuk membuat serta memudahkan pencatatan proses pembuatan proyek yang diperuntukan untuk PT. Teknopro Sukses Persada.",
    tools: ["Laravel", "MySQL", "Tailwind CSS"],
    screenshots: [
      { label: "Screenshot 1", src: "/sit.jpeg" },
      { label: "Screenshot 2", src: "/sit2.jpeg" },
      { label: "Screenshot 3", src: "/sit3.jpeg" },
      { label: "Screenshot 4", src: "/sit4.jpeg" },
      { label: "Screenshot 5", src: "/sit5.jpeg" },
      { label: "Screenshot 6", src: "/sit6.jpeg" },
      { label: "Screenshot 7", src: "/sit7.jpeg" },
      { label: "Screenshot 8", src: "/sit8.jpeg" },
      { label: "Screenshot 9", src: "/sit9.jpeg" },
    ],
  },
  {
    id: "project-3",
    title: "Company Profile PT TEKNOPRO SUKSES PERSADA",
    description:
      "Website company profile untuk PT TEKNOPRO SUKSES PERSADA yang bertujuan untuk memberikan informasi tentang perusahaan, termasuk profil perusahaan, layanan yang ditawarkan, portofolio proyek, kontak, dan alamat.",
    tools: ["React", "Tailwind CSS"],
    screenshots: [
      { label: "Screenshot 1", src: "/company-profile-teknopro (1).webp" },
      { label: "Screenshot 2", src: "/company-profile-teknopro (2).webp" },
      { label: "Screenshot 3", src: "/company-profile-teknopro (3).webp" },
      { label: "Screenshot 4", src: "/company-profile-teknopro (4).webp" },
      { label: "Screenshot 5", src: "/company-profile-teknopro (5).webp" },
      { label: "Screenshot 6", src: "/company-profile-teknopro (6).webp" },
      { label: "Screenshot 7", src: "/company-profile-teknopro (7).webp" },
      { label: "Screenshot 8", src: "/company-profile-teknopro (8).webp" },
      { label: "Screenshot 9", src: "/company-profile-teknopro (9).webp" },
      { label: "Screenshot 10", src: "/company-profile-teknopro (10).webp" },
      { label: "Screenshot 11", src: "/company-profile-teknopro (11).webp" },
      { label: "Screenshot 12", src: "/company-profile-teknopro (12).webp" },
      { label: "Screenshot 13", src: "/company-profile-teknopro (13).webp" },
      { label: "Screenshot 14", src: "/company-profile-teknopro (14).webp" },
      { label: "Screenshot 15", src: "/company-profile-teknopro (15).webp" },
      { label: "Screenshot 16", src: "/company-profile-teknopro (16).webp" },
      { label: "Screenshot 17", src: "/company-profile-teknopro (17).webp" },
    ],
  },

  {
    id: "project-4",
    title: "Perombakan Website Resmi SMK Telekomunikasi Telesandi Bekasi",
    description:
      "Perombakan website resmi SMK Telekomunikasi Telesandi Bekasi yang dikerjakan oleh saya tim saya dan bertujuan untuk memperbarui tampilan serta meningkatkan fungsionalitas website sekolah.",
    tools: ["Laravel", "Tailwind CSS", "MySql"],
    screenshots: [
      { label: "Screenshot 1", src: "/web-smk-telesandi (1).webp" },
      { label: "Screenshot 2", src: "/web-smk-telesandi (2).webp" },
      { label: "Screenshot 3", src: "/web-smk-telesandi (3).webp" },
      { label: "Screenshot 4", src: "/web-smk-telesandi (4).webp" },
      { label: "Screenshot 5", src: "/web-smk-telesandi (5).webp" },
      { label: "Screenshot 6", src: "/web-smk-telesandi (6).webp" },
      { label: "Screenshot 7", src: "/web-smk-telesandi (7).webp" },
      { label: "Screenshot 8", src: "/web-smk-telesandi (8).webp" },
      { label: "Screenshot 9", src: "/web-smk-telesandi (9).webp" },
      { label: "Screenshot 10", src: "/web-smk-telesandi (10).webp" },
    ],
  },

  {
    id: "project-5",
    title: "Sistem Pengadaan",
    description:
      "Aplikasi web untuk pengelolaan master barang, supplier, Purchase Order (PO), penerimaan barang masuk, permintaan barang keluar, riwayat pergerakan stok, serta laporan di PT. Teknopro Sukses Persada.",
    tools: ["Laravel", "Tailwind CSS", "MySQL"],
    screenshots: [
      { label: "Screenshot 1", src: "/sp.jpeg" },
      { label: "Screenshot 2", src: "/sp2.jpeg" },
      { label: "Screenshot 3", src: "/sp3.jpeg" },
      { label: "Screenshot 4", src: "/sp4.jpeg" },
      { label: "Screenshot 5", src: "/sp5.jpeg" },
      { label: "Screenshot 6", src: "/sp6.jpeg" },
      { label: "Screenshot 7", src: "/sp7.jpeg" },
      { label: "Screenshot 8", src: "/sp8.jpeg" },
      { label: "Screenshot 9", src: "/sp9.jpeg" },
      { label: "Screenshot 10", src: "/sp10.jpeg" },
      { label: "Screenshot 11", src: "/sp11.jpeg" },
      { label: "Screenshot 12", src: "/sp12.jpeg" },
      { label: "Screenshot 13", src: "/sp13.jpeg" },
      { label: "Screenshot 14", src: "/sp14.jpeg" },
    ],
  },

  {
    id: "project-6",
    title: "Sistem Pemesanan",
    description:
      "Manajemen pemesanan dan proyek untuk PT. Teknopro Sukses Persada. Aplikasi ini menangani data proyek dan PO, pelacakan tahap produksi sampai pengiriman, pembayaran bertahap (DP 90% dan pelunasan 10%), verifikasi bukti transfer, pembuatan PDF Quotation dan Invoice, serta ekspor CSV.",
    tools: ["Laravel", "Tailwind CSS", "MySQL"],
    screenshots: [
      { label: "Screenshot 1", src: "/spem.jpeg" },
      { label: "Screenshot 2", src: "/spem2.jpeg" },
      { label: "Screenshot 3", src: "/spem3.jpeg" },
      { label: "Screenshot 4", src: "/spem4.jpeg" },
      { label: "Screenshot 5", src: "/spem5.jpeg" },
      { label: "Screenshot 6", src: "/spem6.jpeg" },
      { label: "Screenshot 7", src: "/spem7.jpeg" },
      { label: "Screenshot 8", src: "/spem8.jpeg" },
      { label: "Screenshot 9", src: "/spem9.jpeg" },
    ],
  },
];

export const skills: { name: string; level: SkillLevel }[] = [
  { name: "Laravel", level: "Intermediate" },
  { name: "TypeScript", level: "Intermediate" },
  { name: "Next.js", level: "Intermediate" },
  { name: "React", level: "Intermediate" },
  { name: "Node.js", level: "Intermediate" },
  { name: "Bootstrap", level: "Advanced" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "JavaScript", level: "Intermediate" },
  { name: "Visual Basic(VB.NET)", level: "Intermediate" },
  { name: "C#", level: "Beginner" },
  { name: "MySQL", level: "Intermediate" },
  { name: "Microsoft SQL Server", level: "Intermediate" },
  { name: "Git", level: "Intermediate" },
  { name: "Ms Office", level: "Intermediate" },
  { name: "Figma", level: "Beginner" },
];

export const educations: EducationItem[] = [
  {
    id: "edu-1",
    institution: "Cakrawala University",
    degree: "Ilmu Komputer",
    location: "Jakarta Selatan, Indonesia",
    period: "Sep 2026",
    bullets: [
      "Menempuh pendidikan jurusan Ilmu Komputer di Cakrawala University, Jakarta Selatan.",
    ],
  },
  {
    id: "edu-2",
    institution: "SMK Telekomunikasi Telesandi Bekasi",
    degree: "Rekayasa Perangkat Lunak (SMK)",
    location: "Tambun Selatan, Kab. Bekasi, Indonesia",
    period: "Jul 2023 - Jul 2026",
    bullets: [
      "Mempelajari dan mengerjakan pengembangan aplikasi web serta desktop pada jurusan Rekayasa Perangkat Lunak.",
      "Berperan sebagai Front End Developer di SM Dev Creative dan ikut merombak website resmi SMK Telekomunikasi Telesandi Bekasi.",
      "Menjabat sebagai Wakil Ketua dan Pengajar di English Club serta Logistic Staff di Syntax Community.",
      "Meraih Juara 2 Front End Dev Competition kategori SMA/K pada ITecno Cup 2025.",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    title: "Software Deleveloper Intern",
    org: "PT TEKNOPRO SUKSES PERSADA",
    period: "Jul — Oct 2025",
    bullets: [
      "Mengembangan web application untuk kebutuhan internal perusahaan.",
      "Kerjasama tim dalam pengembangan fitur baru dan pemeliharaan aplikasi.",
      "Menggunakan teknologi seperti React, dan Tailwind CSS dalam proyek-proyek yang dikerjakan.",
    ],
  },
  {
    id: "exp-2",
    title: "Front End Developer (Produk Kreatif dan Kewirausahaan)",
    org: "SM Dev Creative",
    period: "2024 — 2025",
    bullets: [
      "Mengembangkan tampilan website yang responsif dan user-friendly.",
      "Mengimplementasikan fitur baru berdasarkan kebutuhan pengguna.",
      "Menggunakan teknologi seperti Laravel, Bootstrap, ataupun Tailwind CSS dalam proyek-proyek yang dikerjakan.",
    ],
  },
  {
    id: "exp-3",
    title: "Pengajar & Wakil Ketua",
    org: "English Club SMK Telekomunikasi Telesandi",
    period: "2024 — 2025",
    bullets: ["Membantu pelaksanaan kegiatan agar terlaksana dengan baik.",
      "Menjadi seksi dokumentasi setiap kegiatan.",
      "Menjadi Pemateri dan wakil dalam aktivitas pelaksanaan kegiatan Ekstrakurikuler English Club."],
  },
];

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "ITecno Cup 2025 -Front End Dev Competition",
    year: "2025",
    description: "Juara 2 Lomba Front End Dev Kategori SMA/K",
    image: "/I-Tecno-Ataya.webp",
  },
];

