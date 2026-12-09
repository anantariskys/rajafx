"use client";
import React from "react";
import CTAImage from "@/assets/cta-img.jpg";
import CTAImage2 from "@/assets/cta-img2.jpg";
import CTAImage3 from "@/assets/cta-image3.png";
import { usePathname } from "next/navigation";
import SectionLayout from "@/layouts/SectionLayout";
import Button from "./Button";
import Link from "next/link";
import { Icon } from "@iconify/react";

const CTA = () => {
  const pathname = usePathname();
  const isMarkets4you = pathname === "/markets4you";
  const isRebate = pathname === "/rebate";

  const getBackgroundImage = () => {
    if (pathname === "/rebate") return CTAImage3.src;
    if (pathname === "/xm/jenis-akun" || pathname.startsWith("/valetax/jenis-akun/")) return CTAImage2.src;
    return CTAImage.src;
  };

  return (
    <SectionLayout
      title={
        pathname === "/xm" && (
          <>
            Mulai Trading di <span className="text-[#1570EF]">XM</span>
          </>
        )
      }
    >
      <main
        className="w-full md:aspect-[16/6] min-h-[172px] rounded-2xl relative text-white flex items-center justify-center bg-primary bg-cover bg-top bg-no-repeat overflow-hidden"
        style={{ backgroundImage: `url(${getBackgroundImage()})` }}
      >
        <div
          className={`absolute inset-0 ${
            isMarkets4you || isRebate ? "bg-black bg-opacity-85" : "bg-primary bg-opacity-75"
          }`}
        />
        <div className="relative flex text-center px-3 md:px-4 py-6 md:py-8 w-full flex-col md:gap-6 gap-3 items-center justify-center">
          {pathname === "/rebate" ? (
            <>
              <p className="md:text-4xl text-xl font-bold tracking-[-0.5px] text-center md:max-w-2xl md:leading-[44px]">
                Hubungi Customer Service{" "}
                <br className="hidden md:block" />
                dan Klaim Rebate Anda.
              </p>
              <div className="flex items-start md:items-center gap-2 rounded-lg border border-white/10 bg-white/5 md:px-4 px-3 md:py-3 py-2 text-left md:text-sm text-[10px] text-[#E8E8E9] max-w-[90%]">
                <Icon icon="material-symbols:mail-outline" className="shrink-0 text-[#22C55E] md:text-lg text-sm" aria-hidden />
                <p>
                  Untuk klaim rebate silahkan email ke{" "}
                  <a href="mailto:rajafxcs@gmail.com" className="text-[#22C55E] underline underline-offset-2">
                    rajafxcs@gmail.com
                  </a>{" "}
                  dengan menyebutkan nomor akun
                </p>
              </div>
              <p className="flex items-start md:items-center gap-1.5 md:text-xs text-[9px] text-[#B8BCC6] max-w-[90%] text-left">
                <Icon icon="material-symbols:info-outline" className="shrink-0 md:text-sm text-xs" aria-hidden />
                Disclaimer: Rebate yang tidak diklaim selama lebih dari 3 bulan akan dianggap hangus.
              </p>
            </>
          ) : pathname === "/xm/jenis-akun" || pathname.startsWith("/valetax/jenis-akun/") ? (
            <>
              <p className="md:text-5xl text-xl font-semibold text-center md:max-w-4xl">
                Ingin mencoba simulasi trading?
              </p>
              <p className="md:text-base text-xs">
                Mulai demo trading untuk mendapatkan simulasi dan uji strategi trading dengan dana virtual.
              </p>
            </>
          ) : isMarkets4you ? (
            <>
              <p className="md:text-4xl text-xl font-bold tracking-[-0.5px] text-center md:max-w-2xl md:leading-[44px]">
                Tertarik Mengenal{" "}
                <br className="hidden md:block" />
                <span className="text-[#22C55E]">Markets4you</span> Lebih Lanjut?
              </p>
              <p className="md:text-base text-xs text-[#B8BCC6] md:max-w-2xl md:leading-[26px]">
                Masih memiliki pertanyaan mengenai Markets4you, pilihan akun, atau
                proses registrasi? Tim RajaFX siap membantu memberikan informasi
                yang Anda butuhkan.
              </p>
            </>
          ) : (
            <div className="space-y-4">
            <p className="md:text-5xl text-xl font-semibold  text-center md:max-w-4xl">
              Bingung memulai trading? 
            </p>
            <p className="md:text-5xl text-xl font-semibold  text-center md:max-w-4xl">
             Konsultasikan dengan tim {" "}
              <span className="text-[#25C660]">RajaFx</span>
            </p>
            </div>
          )}
          <Link href={
            pathname === "/xm/jenis-akun" || pathname.startsWith("/valetax/jenis-akun/") ? 'https://ma.valetax.com/partner/IB6406734' :
            '/hubungi-kami'
          }>
            <Button variant="secondary">{pathname === "/xm/jenis-akun" || pathname.startsWith("/valetax/jenis-akun/") ? 'Mulai' : 'Hubungi Kami'}</Button>
          </Link>
        </div>
      </main>
    </SectionLayout>
  );
};

export default CTA;