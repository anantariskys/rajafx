import { langkahMarkets4you } from "@/data/markets4you";

const Langkah = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container space-y-8">
        <div className="max-w-[672px] space-y-2">
          <h2 className="text-3xl font-bold tracking-[-0.5px] text-primary md:text-4xl md:leading-[44px]">
            Bagaimana Cara Memulai
            <br className="hidden md:block" /> Trading di Markets4you?
          </h2>
          <p className="text-sm leading-[22px] text-[#45474B]">
            RajaFX bertindak sebagai mitra informasi afiliasi untuk membantu Anda
            memahami proses registrasi dan ketentuan akun sebelum membuka
            rekening di Markets4you.
          </p>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {langkahMarkets4you.map((step, index) => (
            <li
              key={step.title}
              className="space-y-4 rounded-xl border border-[#E2E4EA] bg-[#F7F8FA] p-[25px]"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-white">
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold leading-7 text-primary">
                {step.title}
              </h3>
              <p className="text-sm leading-[22px] text-[#45474B]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Langkah;
