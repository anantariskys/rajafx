import type { Metadata } from "next";
import Hero from "@/components/Section/markets4you/Hero";
import About from "@/components/Section/markets4you/About";
import Layanan from "@/components/Section/markets4you/Layanan";
import Benefit from "@/components/Section/markets4you/Benefit";
import JenisAkun from "@/components/Section/markets4you/JenisAkun";
import Langkah from "@/components/Section/markets4you/Langkah";

export const metadata: Metadata = {
  title: "Markets4you | RajaFx",
  description:
    "Informasi layanan, jenis akun Classic & Cent, dan cara memulai trading di Markets4you bersama RajaFX.",
};

const Markets4you = () => {
  return (
    <>
      <Hero />
      <About />
      <Layanan />
      <Benefit />
      <JenisAkun />
      <Langkah />
      <div className="h-20" aria-hidden />
    </>
  );
};

export default Markets4you;
