import Image from "next/image";
import Link from "next/link";
import { brokerComparison } from "@/data/brokers";

const BrokerTable = () => {
  const { columns, rows } = brokerComparison;

  return (
    <section className="bg-white pb-20 pt-10">
      <div className="container space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-[-0.5px] text-primary md:text-4xl md:leading-[44px]">
            Perbandingan Broker &amp; Akun
          </h2>
          <p className="max-w-[556px] text-sm leading-[22px] text-[#45474B]">
            Bandingkan regulasi, spesifikasi akun, minimum deposit, dan platform
            trading dari ketiga broker secara berdampingan.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E4EA] bg-white">
          <table className="w-full min-w-[760px] table-fixed text-sm">
            <thead>
              <tr className="border-b border-[#E2E4EA] bg-[#F7F8FA]">
                <th
                  scope="col"
                  className="px-4 py-5 text-left text-xs font-semibold uppercase tracking-[0.6px] text-[#45474B]"
                >
                  Perbandingan
                </th>
                {columns.map((col) => (
                  <th
                    key={col.name}
                    scope="col"
                    className={`p-4 text-center text-base font-semibold ${
                      col.highlight ? "text-[#12804B]" : "text-primary"
                    }`}
                  >
                    {col.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-[#E2E4EA] first:border-t-0">
                  <th scope="row" className="px-4 py-[15px] text-left font-semibold text-primary">
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={i} className="px-4 py-[14px] text-center leading-[22px] text-[#45474B]">
                      {typeof value === "boolean" ? (
                        value ? (
                          <Image
                            src="/icons/home/check-circle.svg"
                            alt="Tersedia"
                            width={20}
                            height={20}
                            className="mx-auto"
                          />
                        ) : (
                          "-"
                        )
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-[#E2E4EA]">
                <th
                  scope="row"
                  className="px-4 py-6 text-left text-xs font-semibold tracking-[0.2px] text-[#45474B]"
                >
                  Aksi
                </th>
                {columns.map((col) => {
                  const external = col.link.startsWith("http");
                  return (
                    <td key={col.name} className="p-4 text-center">
                      <Link
                        href={col.link}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="inline-block rounded-lg bg-primary px-4 py-2 text-xs font-semibold tracking-[0.2px] text-white transition-all active:scale-95"
                      >
                        Buka Akun Sekarang
                      </Link>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default BrokerTable;
