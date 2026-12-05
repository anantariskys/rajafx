import { StaticImageData } from "next/image";
import XMLogo from "@/assets/brokers/xm-logo.png";
import ValetaxLogo from "@/assets/brokers/valetax-logo.png";
import Markets4youLogo from "@/assets/markets4you/logo-markets4you.png";
import { MARKETS4YOU_AFFILIATE_URL } from "./markets4you";

export interface Broker {
  id: number;
  name: string;
  logo: StaticImageData;
  /** Lebar logo (px) pada kartu, tinggi mengikuti rasio gambar. */
  logoWidth: number;
  description: string;
  minDeposit: string;
  spread: string;
  maxLeverage: string;
  accountTypes: string;
  link: string;
  highlight?: boolean;
}

const brokers: Broker[] = [
  {
    id: 1,
    name: "XM",
    logo: XMLogo,
    logoWidth: 52,
    description:
      "Broker forex dan CFD teregulasi oleh otoritas keuangan seperti ASIC dan CySEC dengan spread kompetitif serta materi edukasi lengkap.",
    minDeposit: "$5",
    spread: "0.8 pip",
    maxLeverage: "1:1000",
    accountTypes: "3 tipe",
    link: "/xm",
  },
  {
    id: 2,
    name: "Valetax",
    logo: ValetaxLogo,
    logoWidth: 42,
    description:
      "Menyediakan instrumen forex, indeks, logam, kripto, dan energi dengan kondisi trading fleksibel serta opsi pembayaran lokal.",
    minDeposit: "$1",
    spread: "0.0 pip",
    maxLeverage: "1:2000",
    accountTypes: "6 tipe",
    link: "/valetax",
  },
  {
    id: 3,
    name: "Markets4you",
    logo: Markets4youLogo,
    logoWidth: 94,
    description:
      "Broker global berdiri sejak 2007 dengan layanan multi-aset, aplikasi trading proprietary, serta copy trading Share4you.",
    minDeposit: "$1",
    spread: "Mulai 0.1 pip",
    maxLeverage: "1:2000*",
    accountTypes: "4 tipe",
    link: "/markets4you",
    highlight: true,
  },
];

export const brokerComparison = {
  columns: [
    { name: "XM", link: "https://clicks.pipaffiliates.com/c?c=50430&l=id&p=1", highlight: false },
    { name: "Valetax", link: "https://ma.valetax.com/partner/IB6406734", highlight: false },
    { name: "Markets4you", link: MARKETS4YOU_AFFILIATE_URL, highlight: true },
  ],
  rows: [
    {
      label: "Regulator",
      values: ["ASIC, CySEC, FSC (Offshore), DFSA, FSCA", "Offshore Regulated", "BVI FSC (Offshore)"],
    },
    { label: "Headquarter", values: ["Belize", "Mauritius", "British Virgin Islands"] },
    { label: "Tipe Akun", values: ["3 Tipe", "6 Tipe", "4 Tipe (Classic & Cent)"] },
    { label: "Demo Akun", values: [true, true, true] },
    { label: "Min Deposit", values: ["5 USD", "1 USD", "1 USD (sesuai metode)"] },
  ] as { label: string; values: (string | boolean)[] }[],
};

export default brokers;
