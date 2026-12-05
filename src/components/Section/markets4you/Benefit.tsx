import { Icon } from "@iconify/react/dist/iconify.js";
import { whyMarkets4you } from "@/data/markets4you";

const Benefit = () => {
  return (
    <section className="bg-primary py-16 md:py-20">
      <div className="container space-y-8">
        <div className="max-w-[672px] space-y-2">
          <h2 className="text-3xl font-bold tracking-[-0.5px] text-white md:text-4xl md:leading-[44px]">
            Mengapa Memilih <span className="text-[#20B26C]">Markets4you</span>?
          </h2>
          <p className="text-sm leading-[22px] text-[#B8BCC6]">
            Berbagai fitur teknis dan fleksibilitas akun yang dirancang untuk
            mendukung kebutuhan trader pemula maupun berpengalaman, tetap dengan
            pemahaman risiko pasar.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyMarkets4you.map((item) => (
            <div
              key={item.title}
              className="space-y-2 rounded-xl border border-[#2C323D] bg-[#1A202B] p-[25px]"
            >
              <Icon icon={item.icon} className="text-2xl text-[#22C55E]" />
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-[22px] text-[#B8BCC6]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefit;
