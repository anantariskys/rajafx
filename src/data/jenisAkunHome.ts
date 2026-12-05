// Kartu ringkas jenis akun per broker untuk section "Jenis Akun" di halaman Home.

export type BrokerKey = "xm" | "valetax" | "markets4you";

export interface JenisAkunHomeItem {
  name: string;
  description: string;
  minimumDeposit: string;
  icon: string;
  /** Latar ikon hijau dipakai untuk kartu yang disorot di desain. */
  accent?: boolean;
  link: string;
}

export const brokerTabs: { value: BrokerKey; label: string }[] = [
  { value: "xm", label: "XM" },
  { value: "valetax", label: "Valetax" },
  { value: "markets4you", label: "Markets4you" },
];

export const jenisAkunHome: Record<BrokerKey, JenisAkunHomeItem[]> = {
  xm: [
    {
      name: "Standard",
      description:
        "Akun XM paling populer dengan akses bonus untuk meningkatkan kemampuan trading dan manajemen risiko modal Anda.",
      minimumDeposit: "$5",
      icon: "/icons/akun/layers.svg",
      link: "/xm/jenis-akun",
    },
    {
      name: "Ultra Low",
      description:
        "Solusi ideal bagi Anda yang ingin trading dengan volume tinggi melalui spread, swap, dan komisi yang lebih rendah.",
      minimumDeposit: "$5",
      icon: "/icons/akun/speed.svg",
      accent: true,
      link: "/xm/jenis-akun",
    },
    {
      name: "Shares",
      description:
        "Cocok untuk Anda yang ingin berinvestasi saham dan memanfaatkan beragam peluang di pasar ekuitas global.",
      minimumDeposit: "$10,000",
      icon: "/icons/akun/candle.svg",
      link: "/xm/jenis-akun",
    },
  ],
  valetax: [
    {
      name: "Cent",
      description:
        "Cocok untuk trader pemula dan algoritmik untuk menguji strategi trading dengan modal lebih kecil.",
      minimumDeposit: "$1",
      icon: "/icons/akun/layers.svg",
      link: "/valetax/jenis-akun/cent",
    },
    {
      name: "Standard",
      description:
        "Cocok untuk trader yang mencari leverage hingga 1:2000 dengan kondisi trading kompetitif.",
      minimumDeposit: "$1",
      icon: "/icons/akun/speed-alt.svg",
      accent: true,
      link: "/valetax/jenis-akun/standard",
    },
    {
      name: "ECN",
      description:
        "Cocok untuk trader ahli dan scalper dengan spread mulai nol dan akses likuiditas langsung.",
      minimumDeposit: "$50",
      icon: "/icons/akun/candle-alt.svg",
      link: "/valetax/jenis-akun/ecn",
    },
    {
      name: "Booster",
      description:
        "Menawarkan skema rebate lebih tinggi untuk aktivitas trading pribadi maupun jaringan referral Anda.",
      minimumDeposit: "$1",
      icon: "/icons/akun/layers.svg",
      link: "/valetax/jenis-akun/booster",
    },
    {
      name: "Bonus",
      description:
        "Memberikan fleksibilitas pengelolaan modal dengan dukungan program bonus yang tersedia.",
      minimumDeposit: "$1",
      icon: "/icons/akun/speed-alt.svg",
      accent: true,
      link: "/valetax/jenis-akun/bonus",
    },
    {
      name: "PRO",
      description:
        "Dirancang khusus untuk trader berpengalaman dengan spread rendah dan eksekusi cepat tanpa komisi.",
      minimumDeposit: "$500",
      icon: "/icons/akun/candle-alt.svg",
      link: "/valetax/jenis-akun/pro",
    },
  ],
  markets4you: [
    {
      name: "Classic Standard",
      description:
        "Lot standar tanpa komisi terpisah dengan spread mengambang mulai 0.9 pip.",
      minimumDeposit: "$1",
      icon: "/icons/akun/layers.svg",
      link: "/markets4you",
    },
    {
      name: "Classic Pro",
      description:
        "Lot standar dengan spread ketat mulai 0.1 pip dan komisi per lot untuk trader aktif.",
      minimumDeposit: "$1",
      icon: "/icons/akun/speed-alt.svg",
      accent: true,
      link: "/markets4you",
    },
    {
      name: "Cent Standard",
      description:
        "Akun cent tanpa komisi untuk pemula dan pembelajaran manajemen risiko modal kecil.",
      minimumDeposit: "$1",
      icon: "/icons/akun/candle-alt.svg",
      link: "/markets4you",
    },
    {
      name: "Cent Pro",
      description:
        "Akun cent dengan spread mulai 0.1 pip dan komisi per lot untuk pengujian strategi & EA.",
      minimumDeposit: "$1",
      icon: "/icons/akun/candle-alt.svg",
      link: "/markets4you",
    },
  ],
};
