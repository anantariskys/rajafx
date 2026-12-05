"use client";

import { useState } from "react";
import Link from "next/link";
import SegmentedTabs from "@/components/SegmentedTabs";
import {
  akunMarkets4you,
  MARKETS4YOU_AFFILIATE_URL,
  Markets4youAccountCategory,
} from "@/data/markets4you";

const tabs: { value: Markets4youAccountCategory; label: string }[] = [
  { value: "classic", label: akunMarkets4you.classic.label },
  { value: "cent", label: akunMarkets4you.cent.label },
];

const JenisAkun = () => {
  const [active, setActive] = useState<Markets4youAccountCategory>("classic");
  const akun = akunMarkets4you[active];

  return (
    <section className="border-y border-[#E2E4EA] bg-[#F7F8FA] py-16 md:py-20">
      <div className="container space-y-6">
        <h2 className="text-center text-3xl font-bold tracking-[-0.5px] text-primary md:text-4xl md:leading-[44px]">
          Pilihan Jenis Akun <span className="text-[#12804B]">Markets4you</span>
        </h2>

        <SegmentedTabs
          idPrefix="akun-markets4you"
          ariaLabel="Kategori Akun Markets4you"
          options={tabs}
          value={active}
          onChange={setActive}
        />

        <div
          role="tabpanel"
          id={`akun-markets4you-panel-${active}`}
          aria-labelledby={`akun-markets4you-tab-${active}`}
          className="space-y-6"
        >
          <p className="mx-auto max-w-[672px] text-center text-sm leading-[22px] text-[#45474B]">
            Akun <strong className="font-bold">{akun.intro.lead}</strong>
            {akun.intro.body}
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E4EA] bg-white">
            <table className="w-full min-w-[600px] table-fixed text-left text-sm">
              <thead>
                <tr className="border-b border-[#2C323D] bg-primary">
                  <th
                    scope="col"
                    className="px-4 py-5 text-xs font-semibold uppercase tracking-[0.6px] text-[#B8BCC6]"
                  >
                    {akun.tableTitle}
                  </th>
                  <th scope="col" className="p-4 text-base font-semibold text-white">
                    {akun.columns[0]}
                  </th>
                  <th scope="col" className="p-4 text-base font-semibold text-[#20B26C]">
                    {akun.columns[1]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {akun.rows.map((row) => (
                  <tr key={row.label} className="border-t border-[#E2E4EA] first:border-t-0">
                    <th scope="row" className="px-4 py-[15px] font-semibold text-primary">
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={i}
                        className={`px-4 py-[14px] leading-[22px] ${
                          row.label === "Spread Minimum" && i === 1
                            ? "font-medium text-primary"
                            : "text-[#45474B]"
                        }`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td />
                  <td colSpan={2} className="px-4 pb-4 pt-2">
                    <Link
                      href={MARKETS4YOU_AFFILIATE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-lg bg-[#39A575] px-6 py-3 text-center text-sm font-semibold text-[#E8E8E9] transition-all hover:brightness-110 active:scale-[0.99]"
                    >
                      Buka Akun Markets4you
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs leading-[18px] tracking-[0.1px] text-[#45474B]">
          *Ketentuan spesifikasi akun (termasuk minimum deposit per metode
          pembayaran, besaran komisi, spread, dan batas leverage maksimal)
          bergantung pada kondisi akun, instrumen yang diperdagangkan, ekuitas,
          serta yurisdiksi yang berlaku pada Markets4you.
        </p>
      </div>
    </section>
  );
};

export default JenisAkun;
