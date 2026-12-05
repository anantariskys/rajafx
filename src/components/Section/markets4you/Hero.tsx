import Image from "next/image";
import Link from "next/link";
import HeroPlatform from "@/assets/markets4you/hero-platform.jpg";
import { MARKETS4YOU_AFFILIATE_URL } from "@/data/markets4you";

const Hero = () => {
  return (
    <header className="relative overflow-hidden bg-[#020D07] pt-32 md:pt-[152px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-48 left-1/2 h-[420px] w-[140%] -translate-x-1/2 rounded-full bg-[#124D2E] opacity-80 blur-[64px]" />
        <div className="absolute -bottom-32 left-1/2 h-[260px] w-[80%] -translate-x-1/2 rounded-full bg-[#20B26C] opacity-25 blur-[64px]" />
      </div>

      <div className="container relative flex flex-col items-center text-center">
        <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-[-0.75px] text-white md:text-[44px] md:leading-[54px]">
          Jelajahi Peluang Trading bersama
          <br />
          <span className="text-[#39A575]">Markets4you</span>
        </h1>
        <p className="mt-6 max-w-[625px] leading-[26px] text-[#B8BCC6]">
          Markets4you menghadirkan beragam pilihan instrumen dan platform
          trading. Temukan informasi lengkapnya bersama RajaFX.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={MARKETS4YOU_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#39A575] px-6 py-3 text-sm font-semibold text-[#E8E8E9] transition-all hover:brightness-110 active:scale-95"
          >
            Daftar Sekarang
          </Link>
          <Link
            href="#markets4you-layanan"
            className="flex items-center gap-2 rounded-lg border border-[#124D2E] bg-[#020D07]/70 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#39A575] active:scale-95"
          >
            Pelajari Layanan
            <Image
              src="/icons/markets4you/arrow-down.svg"
              alt=""
              width={16}
              height={16}
            />
          </Link>
        </div>

        <div className="mt-10 w-full max-w-[896px] rounded-t-2xl border border-b-0 border-[#124D2E] bg-[#020D07]/90 p-3 pb-0">
          <div className="overflow-hidden rounded-t-xl">
            <Image
              src={HeroPlatform}
              alt="Tampilan platform trading Markets4you pada desktop dan perangkat mobile"
              className="aspect-[870/384] w-full object-cover"
              priority
              sizes="(min-width: 1024px) 870px, 100vw"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
