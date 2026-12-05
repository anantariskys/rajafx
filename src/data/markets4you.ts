export const MARKETS4YOU_AFFILIATE_URL =
  "https://account.markets4you.online/en/user-registration/?affid=wudfpw5";

export const layananMarkets4you = [
  {
    icon: "/icons/markets4you/forex.svg",
    title: "Forex Trading",
    description:
      "Perdagangan pasangan mata uang mayor, minor, dan eksotik secara global dengan kuotasi harga real-time dan eksekusi pasar.",
  },
  {
    icon: "/icons/markets4you/cfd.svg",
    title: "CFD Trading",
    description:
      "Kontrak perbedaan (Contract for Difference) yang memungkinkan trader berpartisipasi pada pergerakan harga aset tanpa memiliki aset fisiknya.",
  },
  {
    icon: "/icons/markets4you/komoditas.svg",
    title: "Komoditas Trading",
    description:
      "Akses trading CFD pada logam mulia seperti emas (XAU) dan perak (XAG), serta komoditas energi seperti minyak mentah.",
  },
  {
    icon: "/icons/markets4you/indeks.svg",
    title: "Indeks Trading",
    description:
      "Perdagangan CFD indeks saham utama dunia untuk memantau dan mengambil posisi pada kinerja pasar ekuitas regional maupun global.",
  },
  {
    icon: "/icons/markets4you/saham.svg",
    title: "Stock Trading (CFD Saham)",
    description:
      "Instrumen CFD saham perusahaan internasional ternama yang dapat diperdagangkan langsung dari platform trading Anda.",
  },
  {
    icon: "/icons/markets4you/copy-trading.svg",
    title: "Copy Trading / Share4you",
    description:
      "Layanan copy trading milik Markets4you yang memungkinkan pengguna menyalin strategi trader lain secara otomatis sesuai profil risiko masing-masing.",
    badge: "Fitur Pendukung",
  },
];

export const whyMarkets4you = [
  {
    icon: "material-symbols:account-balance-wallet-outline",
    title: "Pilihan Akun Beragam",
    description:
      "Tersedia akun Classic dan Cent dengan varian Standard serta Pro sesuai ukuran modal dan gaya trading.",
  },
  {
    icon: "material-symbols:desktop-windows-outline",
    title: "Dukungan MT4 & MT5",
    description:
      "Kompatibel penuh dengan MetaTrader 4 dan MetaTrader 5 untuk analisis teknikal maupun otomasi EA.",
  },
  {
    icon: "material-symbols:smartphone-outline",
    title: "Aplikasi Markets4you",
    description:
      "Aplikasi trading proprietary untuk memantau pasar, mengelola akun, dan mengeksekusi order dari ponsel.",
  },
  {
    icon: "material-symbols:sync-alt",
    title: "Copy Trading Share4you",
    description:
      "Ekosistem social trading untuk mengikuti strategi trader lain dengan pengaturan rasio risiko mandiri.",
  },
  {
    icon: "material-symbols:tune",
    title: "Opsi Leverage Fleksibel",
    description:
      "Pilihan rasio leverage yang dapat disesuaikan berdasarkan tipe akun, ekuitas, dan ketentuan yurisdiksi.",
  },
  {
    icon: "material-symbols:stacked-line-chart",
    title: "Struktur Spread Kompetitif",
    description:
      "Tersedia opsi akun tanpa komisi (Standard) maupun spread mengambang rendah mulai 0.1 pip (Pro).",
  },
  {
    icon: "material-symbols:payments-outline",
    title: "Deposit & Penarikan",
    description:
      "Mendukung berbagai saluran pembayaran untuk deposit serta penarikan dana sesuai wilayah.",
  },
  {
    icon: "material-symbols:support-agent",
    title: "Dukungan Pelanggan",
    description:
      "Layanan dukungan multibahasa dari broker, dilengkapi bantuan konsultasi awal oleh tim RajaFX.",
  },
];

export type Markets4youAccountCategory = "classic" | "cent";

export const akunMarkets4you: Record<
  Markets4youAccountCategory,
  {
    label: string;
    intro: { lead: string; body: string };
    tableTitle: string;
    columns: [string, string];
    rows: { label: string; values: [string, string] }[];
  }
> = {
  classic: {
    label: "Classic",
    intro: {
      lead: "Classic",
      body: " menggunakan lot standar (100.000 unit per 1.00 lot) untuk trader reguler hingga berpengalaman, tersedia dalam opsi tanpa komisi (Standard) maupun spread lebih ketat dengan komisi per lot (Pro).",
    },
    tableTitle: "Spesifikasi Akun Classic",
    columns: ["Classic Standard", "Classic Pro"],
    rows: [
      {
        label: "Minimum Deposit",
        values: [
          "Mulai $1 (sesuai metode pembayaran)",
          "Mulai $1 (sesuai metode pembayaran)",
        ],
      },
      {
        label: "Spread Minimum",
        values: ["Mulai 0.9 pip (mengambang)", "Mulai 0.1 pip (mengambang)"],
      },
      {
        label: "Komisi",
        values: ["Tanpa komisi ($0)", "Berlaku komisi per lot"],
      },
      { label: "Leverage Maksimal", values: ["Hingga 1:2000*", "Hingga 1:2000*"] },
      { label: "Volume Trading Minimum", values: ["0.01 cent lot", "0.01 cent lot"] },
      { label: "Tipe Eksekusi", values: ["Market Execution", "Market Execution"] },
      {
        label: "Profil Trader yang Cocok",
        values: [
          "Trader pemula & pembelajaran manajemen risiko dengan modal lebih kecil",
          "Trader berpengalaman yang ingin menguji strategi atau EA ber spread rendah di akun cent",
        ],
      },
    ],
  },
  cent: {
    label: "Cent",
    intro: {
      lead: "Cent",
      body: " menggunakan lot cent (1.000 unit per 1.00 lot) dengan saldo dalam satuan sen (1 USD = 100 Cent), cocok untuk pemula, modal lebih kecil, atau menguji strategi dan EA pada varian Standard maupun Pro.",
    },
    tableTitle: "Spesifikasi Akun Cent",
    columns: ["Cent Standard", "Cent Pro"],
    rows: [
      {
        label: "Minimum Deposit",
        values: [
          "Mulai $1 (sesuai metode pembayaran)",
          "Mulai $1 (sesuai metode pembayaran)",
        ],
      },
      {
        label: "Spread Minimum",
        values: ["Mulai 0.9 pip (mengambang)", "Mulai 0.1 pip (mengambang)"],
      },
      {
        label: "Komisi",
        values: ["Tanpa komisi ($0)", "Berlaku komisi per lot"],
      },
      { label: "Leverage Maksimal", values: ["Hingga 1:2000*", "Hingga 1:2000*"] },
      {
        label: "Volume Trading Minimum",
        values: ["0.01 lot standar", "0.01 lot standar"],
      },
      { label: "Tipe Eksekusi", values: ["Market Execution", "Market Execution"] },
      {
        label: "Profil Trader yang Cocok",
        values: [
          "Trader reguler yang menyukai struktur biaya sederhana tanpa komisi terpisah",
          "Trader aktif, day trader, scalper, & pengguna EA yang memprioritaskan spread ketat",
        ],
      },
    ],
  },
};

export const langkahMarkets4you = [
  {
    title: "Hubungi Tim RajaFX",
    description:
      "Konsultasikan pertanyaan Anda mengenai karakteristik broker Markets4you, perbedaan jenis akun, maupun alur pendaftaran awal melalui halaman Hubungi Kami.",
  },
  {
    title: "Dapatkan Informasi dan Panduan Registrasi",
    description:
      "Tim RajaFX akan membagikan informasi lengkap mengenai persyaratan verifikasi identitas serta langkah teknis pembuatan akun langsung di portal resmi Markets4you.",
  },
  {
    title: "Pelajari Persyaratan dan Mulai Trading Setelah Memahami Risikonya",
    description:
      "Pastikan Anda membaca seluruh syarat ketentuan dan memahami risiko kerugian finansial sebelum melakukan pendanaan serta transaksi secara mandiri di platform Markets4you.",
  },
];
