export type YogaModeId = "hatha" | "vinyasa" | "prenatal" | "core";

export interface YogaHotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  x: number;
  y: number;
}

export interface YogaMode {
  id: YogaModeId;
  shortLabel: string;
  name: string;
  code: string;
  accent: string;
  accentSoft: string;
  badge: string;
  image: string;
  imageAlt: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroLead: string;
  chapter2Title: string;
  specsLeft: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  specsRight: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  chapter3Eyebrow: string;
  chapter3Headline: string;
  chapter3Body: string;
  chapter3Pills: string[];
  chapter4Eyebrow: string;
  chapter4Headline: string;
  chapter4Sub: string;
  hotspots: YogaHotspot[];
  bookingTitle: string;
  bookingNote: string;
  variants: { label: string; duration: string }[];
}

export const YOGA_BUSINESS = {
  name: "Rumah Yoga Jababeka",
  shortName: "rumah yoga.",
  tagline: "Ladies-Only Yoga & Mindful Movement Studio · CBD Jababeka, Cikarang",
  locationShort: "CBD Jababeka, Cikarang Utara",
  address:
    "Kawasan CBD Jababeka, Cikarang Utara, Kabupaten Bekasi, Jawa Barat (Studio Khusus Wanita · Akses mudah dari Jababeka 2 & Mekarmukti)",
  hours: "Jadwal kelas pagi, sore & akhir pekan · Cek jadwal mingguan di @rumahyogajababeka",
  instagramHandle: "@rumahyogajababeka",
  instagramHref: "https://www.instagram.com/rumahyogajababeka/",
  mapsQuery: "Rumah Yoga Jababeka CBD Cikarang Utara Bekasi",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Rumah+Yoga+Jababeka+Cikarang+Utara+Bekasi",
};

export const CLASS_LEVELS = [
  { id: "beginner", label: "Pemula / First-Timer", desc: "Baru mulai, fokus napas & dasar" },
  { id: "regular", label: "Regular Flow", desc: "Sudah rutin latihan mingguan" },
  { id: "morning", label: "Sesi Pagi", desc: "Segar sebelum mulai aktivitas" },
  { id: "evening", label: "Sesi Sore / Malam", desc: "Relaksasi sepulang kerja" },
];

export const YOGA_MODES: YogaMode[] = [
  {
    id: "hatha",
    shortLabel: "Hatha & Pemula",
    name: "Hatha & Beginner Yoga",
    code: "01",
    accent: "#D64B7A",
    accentSoft: "rgba(214, 75, 122, 0.16)",
    badge: "Beginner Friendly",
    image: "/images/yoga-hatha.jpg",
    imageAlt: "Latihan Hatha Yoga untuk pemula di studio khusus wanita yang tenang",
    heroEyebrow: "01 — LADIES-ONLY MINDFUL FOUNDATION",
    heroHeadline: "Tarik napas. Lepaskan kaku tubuh.",
    heroLead:
      "Kelas Hatha Yoga ramah pemula khusus wanita di CBD Jababeka — tempo tenang dengan panduan postur bertahap untuk melenturkan punggung, bahu, dan pinggul.",
    chapter2Title: "SPESIFIKASI KELAS",
    specsLeft: [
      { label: "LEVEL", value: "ALL LEVELS", sub: "Sangat ramah untuk pemula total" },
      { label: "FOKUS", value: "POSTURE & BREATH", sub: "Pranayama & alignment dasar" },
    ],
    specsRight: [
      { label: "DURASI", value: "60 MENIT", sub: "Pemanasan, asana & savasana" },
      { label: "PRIVASI", value: "LADIES ONLY", sub: "100% ruang nyaman khusus wanita" },
    ],
    chapter3Eyebrow: "03 — CALM & FLEXIBILITY",
    chapter3Headline: "Tidak harus lentur dulu untuk mulai yoga.",
    chapter3Body:
      "Instruktur membantu penyesuaian menggunakan balok dan strap yoga agar setiap peserta bisa merasakan peregangan yang aman tanpa memaksakan sendi.",
    chapter3Pills: ["Khusus Wanita", "Alat Bantu Props", "Panduan Postur", "Savasana Relaksasi"],
    chapter4Eyebrow: "04 — FOKUS MANFAAT TUBUH",
    chapter4Headline: "Melemaskan area paling lelah akibat duduk seharian.",
    chapter4Sub: "Klik titik anatomi untuk melihat manfaat kelas Hatha Yoga.",
    hotspots: [
      {
        id: "shoulder",
        label: "Bahu & Leher",
        title: "Upper Back & Neck Release",
        detail: "Membuka dada dan meredakan tegang bahu akibat menatap layar laptop atau berkendara.",
        x: 42,
        y: 34,
      },
      {
        id: "spine",
        label: "Tulang Belakang",
        title: "Spinal Decompression",
        detail: "Peregangan tulang belakang bertahap untuk membantu postur lebih tegak dan nyaman.",
        x: 62,
        y: 48,
      },
      {
        id: "hip",
        label: "Pinggul & Kaki",
        title: "Gentle Hip Opener",
        detail: "Melancarkan kelenturan pinggul dan paha belakang secara perlahan dan aman.",
        x: 46,
        y: 68,
      },
    ],
    bookingTitle: "Daftar Kelas Hatha & Pemula.",
    bookingNote:
      "Pilih level dan paket kelas di bawah, lalu konfirmasi jadwal mingguan terbaru via Instagram @rumahyogajababeka.",
    variants: [
      { label: "Drop-In / Trial Class (1x Pertemuan)", duration: "60 mnt" },
      { label: "Paket Reguler 4x / Bulan", duration: "60 mnt / sesi" },
      { label: "Private / Semi-Private Session", duration: "60 mnt" },
    ],
  },
  {
    id: "vinyasa",
    shortLabel: "Vinyasa Flow",
    name: "Vinyasa Dynamic Flow",
    code: "02",
    accent: "#E05263",
    accentSoft: "rgba(224, 82, 99, 0.16)",
    badge: "Active Sweat",
    image: "/images/yoga-vinyasa.jpg",
    imageAlt: "Kelas Vinyasa Flow aktif untuk pembakaran kalori dan stamina wanita",
    heroEyebrow: "02 — BREATH-SYNCHRONIZED FLOW",
    heroHeadline: "Gerak mengalir. Energi kembali penuh.",
    heroLead:
      "Rangkaian transisi pose yang dinamis dan menyatu dengan irama napas untuk meningkatkan stamina, membakar kalori, dan membentuk otot tubuh secara seimbang.",
    chapter2Title: "SPESIFIKASI FLOW",
    specsLeft: [
      { label: "INTENSITAS", value: "MODERATE+", sub: "Aktif berkeringat & menyegarkan" },
      { label: "RITME", value: "FLOWING", sub: "Transisi pose halus selaras napas" },
    ],
    specsRight: [
      { label: "DURASI", value: "60 MENIT", sub: "Termasuk pendinginan mendalam" },
      { label: "MANFAAT", value: "TONE & CARDIO", sub: "Kekuatan lengan, core & kaki" },
    ],
    chapter3Eyebrow: "03 — ACTIVE MINDFULNESS",
    chapter3Headline: "Olahraga yang menyehatkan tubuh sekaligus menenangkan pikiran.",
    chapter3Body:
      "Sangat digemari wanita pekerja di Jababeka yang ingin berkeringat optimal setelah jam kantor tanpa benturan keras pada persendian.",
    chapter3Pills: ["Sun Salutation", "Low-Impact Cardio", "Full Body Toning", "Mood Booster"],
    chapter4Eyebrow: "04 — AREA AKTIVASI OTOT",
    chapter4Headline: "Mengaktifkan seluruh kelompok otot secara harmonis.",
    chapter4Sub: "Klik titik detail untuk melihat fokus latihan Vinyasa Flow.",
    hotspots: [
      {
        id: "arms",
        label: "Lengan & Bahu",
        title: "Chaturanga & Upper Strength",
        detail: "Melatih kekuatan lengan atas dan stabilitas bahu dengan teknik yang aman.",
        x: 38,
        y: 38,
      },
      {
        id: "core",
        label: "Otot Perut",
        title: "Core Engagement",
        detail: "Setiap transisi menjaga otot perut tetap aktif untuk menopang punggung bawah.",
        x: 58,
        y: 54,
      },
      {
        id: "legs",
        label: "Kaki & Keseimbangan",
        title: "Warrior & Balance Series",
        detail: "Membangun kekuatan paha, betis, serta fokus keseimbangan tubuh.",
        x: 46,
        y: 72,
      },
    ],
    bookingTitle: "Gabung Kelas Vinyasa Flow.",
    bookingNote:
      "Cocok untuk Anda yang ingin sesi latihan lebih aktif dan berkeringat bersama komunitas wanita Jababeka.",
    variants: [
      { label: "Vinyasa Flow Drop-In", duration: "60 mnt" },
      { label: "Paket Aktif 8x / Bulan", duration: "60 mnt / sesi" },
      { label: "Weekend Morning Flow", duration: "60 mnt" },
    ],
  },
  {
    id: "prenatal",
    shortLabel: "Gentle & Prenatal",
    name: "Gentle & Prenatal Yoga",
    code: "03",
    accent: "#9D5C88",
    accentSoft: "rgba(157, 92, 136, 0.16)",
    badge: "Restorative",
    image: "/images/yoga-prenatal.jpg",
    imageAlt: "Latihan gentle yoga dan relaksasi pernapasan lembut untuk wanita",
    heroEyebrow: "03 — GENTLE CARE & RESTORATIVE",
    heroHeadline: "Lembut, aman, dan menenangkan jiwa.",
    heroLead:
      "Gerakan peregangan lembut, teknik pernapasan dalam, serta relaksasi pinggang untuk ibu hamil maupun wanita yang membutuhkan pemulihan tubuh dari kelelahan.",
    chapter2Title: "SPESIFIKASI GENTLE",
    specsLeft: [
      { label: "TEMPO", value: "SLOW & SAFE", sub: "Minim tekanan, fokus kenyamanan" },
      { label: "DUKUNGAN", value: "BOLSTER & MAT", sub: "Penopang empuk & ruang sejuk" },
    ],
    specsRight: [
      { label: "DURASI", value: "60 MENIT", sub: "Peregangan + relaksasi panjang" },
      { label: "MANFAAT", value: "BETTER SLEEP", sub: "Bantu kurangi pegal & stres" },
    ],
    chapter3Eyebrow: "03 — RESTORE YOUR BALANCE",
    chapter3Headline: "Ruang aman untuk mendengarkan kebutuhan tubuh sendiri.",
    chapter3Body:
      "Menggabungkan peregangan lembut pada pinggang bawah, pembukaan panggul, dan latihan napas ritmis yang membantu menenangkan sistem saraf.",
    chapter3Pills: ["Prenatal Friendly", "Lower Back Relief", "Deep Breathing", "Restorative Sleep"],
    chapter4Eyebrow: "04 — FOKUS RELAKSASI",
    chapter4Headline: "Meredakan ketegangan di titik-titik sensitif wanita.",
    chapter4Sub: "Pilih titik detail untuk melihat manfaat sesi Gentle & Prenatal.",
    hotspots: [
      {
        id: "breath",
        label: "Pernapasan",
        title: "Calming Breathwork",
        detail: "Latihan napas diafragma untuk membantu ketenangan pikiran dan kualitas tidur.",
        x: 42,
        y: 36,
      },
      {
        id: "lowerback",
        label: "Pinggang Bawah",
        title: "Lumbar Tension Relief",
        detail: "Gerakan cat-cow dan peregangan halus untuk meringankan rasa pegal di punggung bawah.",
        x: 64,
        y: 52,
      },
      {
        id: "pelvic",
        label: "Panggul & Kaki",
        title: "Pelvic Mobility & Circulation",
        detail: "Membantu kelancaran sirkulasi kaki dan fleksibilitas area panggul secara aman.",
        x: 46,
        y: 70,
      },
    ],
    bookingTitle: "Jadwalkan Gentle / Prenatal Yoga.",
    bookingNote:
      "Informasikan usia kehamilan atau kondisi fisik khusus kepada admin saat mendaftar agar instruktur dapat menyiapkan modifikasi terbaik.",
    variants: [
      { label: "Gentle Restorative Yoga", duration: "60 mnt" },
      { label: "Prenatal Yoga Class (Ibu Hamil)", duration: "60 mnt" },
      { label: "Private Prenatal Session", duration: "60 mnt" },
    ],
  },
  {
    id: "core",
    shortLabel: "Core & Posture",
    name: "Core Strength & Posture",
    code: "04",
    accent: "#7E2D58",
    accentSoft: "rgba(126, 45, 88, 0.16)",
    badge: "Sculpt & Align",
    image: "/images/yoga-aerial.jpg",
    imageAlt: "Latihan penguatan otot inti dan postur tubuh di Rumah Yoga Jababeka",
    heroEyebrow: "04 — CORE STABILITY & ALIGNMENT",
    heroHeadline: "Postur tegap. Otot inti lebih kuat.",
    heroLead:
      "Kombinasi latihan penguatan otot perut dalam, stabilitas panggul, dan peregangan postur untuk tubuh yang lebih kuat, proporsional, dan bebas nyeri punggung.",
    chapter2Title: "SPESIFIKASI CORE",
    specsLeft: [
      { label: "TARGET", value: "DEEP CORE", sub: "Perut dalam, punggung & glutes" },
      { label: "HASIL", value: "POSTURE LIFT", sub: "Mengurangi bungkuk akibat meja kerja" },
    ],
    specsRight: [
      { label: "DURASI", value: "60 MENIT", sub: "Latihan terstruktur + stretching" },
      { label: "KELAS", value: "SMALL GROUP", sub: "Koreksi gerakan lebih personal" },
    ],
    chapter3Eyebrow: "03 — STRONG FROM THE CENTER",
    chapter3Headline: "Kekuatan sejati dimulai dari keseimbangan inti tubuh.",
    chapter3Body:
      "Dirancang untuk melatih kontrol gerakan secara presisi tanpa perlu alat gym berat — sangat pas untuk membangun kekuatan fungsional wanita.",
    chapter3Pills: ["Core Sculpting", "Posture Correction", "Glute Activation", "Small Group Focus"],
    chapter4Eyebrow: "04 — ZONA PENGUATAN",
    chapter4Headline: "Presisi kontrol di setiap repetisi gerakan.",
    chapter4Sub: "Klik titik zona untuk melihat fokus kelas Core & Posture.",
    hotspots: [
      {
        id: "posture",
        label: "Punggung Atas",
        title: "Thoracic & Shoulder Alignment",
        detail: "Memperkuat otot punggung atas agar bahu tidak mudah membungkuk ke depan.",
        x: 40,
        y: 34,
      },
      {
        id: "abs",
        label: "Deep Core",
        title: "Transverse Abdominis Control",
        detail: "Menguatkan lapisan otot perut dalam yang menopang stabilitas tulang belakang.",
        x: 62,
        y: 52,
      },
      {
        id: "glute",
        label: "Glutes & Stabilitas",
        title: "Hip & Lower Body Balance",
        detail: "Menyeimbangkan kekuatan pinggul dan kaki untuk langkah yang lebih ringan.",
        x: 48,
        y: 70,
      },
    ],
    bookingTitle: "Reservasi Kelas Core & Posture.",
    bookingNote:
      "Kuota kelas dibatasi agar setiap peserta tetap mendapatkan arahan koreksi postur dari instruktur.",
    variants: [
      { label: "Core & Posture Drop-In", duration: "60 mnt" },
      { label: "Paket Konsisten 4x / Bulan", duration: "60 mnt / sesi" },
      { label: "Paket Unlimited / Bulanan", duration: "Sesuai jadwal" },
    ],
  },
];

export const YOGA_MENU = [
  {
    category: "Hatha & Pemula",
    name: "Hatha Yoga for Beginners",
    duration: "60 mnt",
    tag: "Most Loved",
    desc: "Pondasi pose yoga, pernapasan sadar, dan peregangan lembut yang sangat ramah untuk pemula.",
  },
  {
    category: "Hatha & Pemula",
    name: "Morning Stretch & Mobility",
    duration: "60 mnt",
    desc: "Peregangan menyeluruh di pagi hari untuk membangkitkan kelenturan sendi dan energi positif.",
  },
  {
    category: "Vinyasa Flow",
    name: "Vinyasa Dynamic Flow",
    duration: "60 mnt",
    tag: "Active",
    desc: "Rangkaian gerakan mengalir selaras napas untuk stamina, keringat optimal, dan pembentukan otot.",
  },
  {
    category: "Vinyasa Flow",
    name: "After-Work Stress Relief Flow",
    duration: "60 mnt",
    desc: "Sesi sore khusus wanita pekerja Jababeka untuk melepas lelah kantor dengan ritme menyenangkan.",
  },
  {
    category: "Gentle & Prenatal",
    name: "Prenatal Yoga (Ibu Hamil)",
    duration: "60 mnt",
    tag: "Safe Care",
    desc: "Gerakan lembut aman untuk ibu hamil guna meredakan pegal pinggang dan melatih napas persalinan.",
  },
  {
    category: "Gentle & Prenatal",
    name: "Restorative & Deep Stretch",
    duration: "60 mnt",
    desc: "Relaksasi mendalam dengan bolster dan teknik pernapasan untuk membantu kualitas tidur.",
  },
  {
    category: "Core & Posture",
    name: "Core Strength & Posture Alignment",
    duration: "60 mnt",
    desc: "Penguatan otot inti, perut dalam, dan punggung atas untuk memperbaiki postur tubuh.",
  },
  {
    category: "Core & Posture",
    name: "Private / Semi-Private Yoga",
    duration: "60 mnt",
    desc: "Sesi eksklusif 1-on-1 atau bersama sahabat dengan program latihan yang disesuaikan target Anda.",
  },
];

export const YOGA_STEPS = [
  {
    num: "01",
    title: "Pilih Jadwal & Level Kelas",
    desc: "Cek jadwal mingguan di Instagram @rumahyogajababeka dan pilih kelas sesuai level kenyamanan Anda.",
  },
  {
    num: "02",
    title: "Datang Nyaman Tanpa Ribet",
    desc: "Gunakan pakaian olahraga nyaman — ruang studio 100% khusus wanita, sejuk, dan ramah bagi yang berhijab.",
  },
  {
    num: "03",
    title: "Latihan Terpandu & Komunitas Hangat",
    desc: "Instruktur memandu setiap transisi dan modifikasi postur hingga sesi relaksasi penutup (Savasana).",
  },
];

export const YOGA_FAQS = [
  {
    q: "Apakah Rumah Yoga Jababeka khusus wanita?",
    a: "Ya, Rumah Yoga Jababeka adalah studio yoga khusus wanita sehingga aman, privat, dan nyaman bagi seluruh peserta termasuk yang berhijab.",
  },
  {
    q: "Saya belum pernah yoga sama sekali dan badan kaku, apakah boleh ikut?",
    a: "Sangat boleh! Kelas Hatha & Beginner dirancang khusus untuk pemula total. Instruktur akan memandu postur dasar dan menyediakan alat bantu props.",
  },
  {
    q: "Di mana lokasi studio dan bagaimana cek jadwal kelas minggu ini?",
    a: "Studio berlokasi di kawasan CBD Jababeka, Cikarang Utara. Jadwal kelas harian dan pendaftaran slot rutin diperbarui di Instagram resmi @rumahyogajababeka.",
  },
  {
    q: "Apa yang perlu dibawa saat pertama kali datang?",
    a: "Cukup bawa botol minum, handuk kecil, dan pakaian olahraga yang lentur. Jika sudah punya matras pribadi boleh dibawa, atau konfirmasi peminjaman matras ke admin.",
  },
];
