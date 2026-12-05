"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SegmentedTabs from "@/components/SegmentedTabs";
import { BrokerKey, brokerTabs, jenisAkunHome } from "@/data/jenisAkunHome";

const gridCols: Record<BrokerKey, string> = {
  xm: "md:grid-cols-3",
  valetax: "md:grid-cols-3",
  markets4you: "md:grid-cols-2 lg:grid-cols-4",
};

const JenisAkun = () => {
  const [active, setActive] = useState<BrokerKey>("xm");

  return (
    <section className="mb-20 border-y border-[#E2E4EA] bg-[#F7F8FA] py-16 md:py-20">
      <div className="container space-y-8">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.5px] text-primary md:text-4xl md:leading-[44px]">
            Jenis Akun
          </h2>
          <p className="text-sm leading-[22px] text-[#45474B]">
            Pilih broker untuk melihat tipe akun sesuai kebutuhan trading Anda
            yang terus berkembang.
          </p>
        </div>

        <SegmentedTabs
          idPrefix="jenis-akun"
          ariaLabel="Pilih Broker untuk Jenis Akun"
          options={brokerTabs}
          value={active}
          onChange={setActive}
        />

        <div
          role="tabpanel"
          id={`jenis-akun-panel-${active}`}
          aria-labelledby={`jenis-akun-tab-${active}`}
          className={`grid gap-6 ${gridCols[active]}`}
        >
          {jenisAkunHome[active].map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E4EA] bg-white p-[25px]"
            >
              <div className="space-y-2">
                <div
                  className={`flex size-10 items-center justify-center rounded-lg ${
                    item.accent ? "bg-[#C5FFC8]" : "bg-[#F2F3F9]"
                  }`}
                >
                  <Image src={item.icon} alt="" width={20} height={20} />
                </div>
                <h3 className="text-xl font-semibold leading-7 text-primary">
                  {item.name}
                </h3>
                <p className="text-sm leading-[22px] text-[#45474B]">
                  {item.description}
                </p>
              </div>
              <div className="space-y-2 border-t border-[#E2E4EA] pt-2">
                <p className="text-sm font-semibold text-primary">
                  Minimum Deposit {item.minimumDeposit}
                </p>
                <Link
                  href={item.link}
                  className="flex w-fit items-center gap-1 text-xs font-semibold tracking-[0.2px] text-[#45474B] hover:text-primary"
                >
                  Lihat lebih lengkap
                  <Image src="/icons/home/arrow-right.svg" alt="" width={14} height={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JenisAkun;
