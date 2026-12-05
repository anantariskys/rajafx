import Image from "next/image";
import { layananMarkets4you } from "@/data/markets4you";

const Layanan = () => {
  return (
    <section
      id="markets4you-layanan"
      className="scroll-mt-24 border-y border-[#E2E4EA] bg-[#F7F8FA] py-16 md:py-20"
    >
      <div className="container space-y-8">
        <div className="max-w-[672px] space-y-2">
          <h2 className="text-3xl font-bold tracking-[-0.5px] text-primary md:text-4xl md:leading-[44px]">
            Layanan Trading <span className="text-[#12804B]">Markets4you</span>
          </h2>
          <p className="text-sm leading-[22px] text-[#45474B]">
            Markets4you menyediakan beragam instrumen pasar yang dapat
            diperdagangkan serta fitur pendukung untuk membantu strategi trading
            Anda.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-primary">
            Instrumen Pasar yang Tersedia
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {layananMarkets4you.map((item) => {
              const isFeature = Boolean(item.badge);
              return (
                <article
                  key={item.title}
                  className="space-y-4 rounded-xl border border-[#E2E4EA] bg-white p-[25px]"
                >
                  <div
                    className={`flex gap-2 ${
                      isFeature ? "flex-col gap-1" : "items-center"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex size-10 items-center justify-center rounded-lg ${
                          isFeature ? "bg-[#F2F3F9]" : "bg-[#EAF8F1]"
                        }`}
                      >
                        <Image src={item.icon} alt="" width={20} height={20} />
                      </div>
                      {item.badge && (
                        <span className="rounded-full bg-[#F2F3F9] px-2.5 py-1 text-xs font-semibold tracking-[0.2px] text-[#45474B]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="font-semibold text-primary">{item.title}</h4>
                  </div>
                  <p className="text-sm leading-[22px] text-[#45474B]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Layanan;
