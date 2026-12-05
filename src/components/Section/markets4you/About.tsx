import Image from "next/image";
import Logo from "@/assets/markets4you/logo-markets4you.png";

const About = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="max-w-[631px] space-y-4">
          <h2 className="text-3xl font-bold tracking-[-0.5px] text-primary md:text-4xl md:leading-[44px]">
            Apa Itu <span className="text-[#12804B]">Markets4you</span>?
          </h2>
          <p className="leading-[26px] text-[#45474B]">
            Markets4you merupakan perusahaan penyedia layanan trading online
            internasional yang hadir sejak 2007 dengan nama Forex4you. Seiring
            perkembangannya, Markets4you menghadirkan layanan trading multi-aset
            yang memberikan akses ke berbagai instrumen di pasar keuangan global.
          </p>
          <p className="text-sm leading-[26px] text-[#45474B]">
            Selain menyediakan perdagangan forex, CFD, komoditas, indeks, dan
            saham, Markets4you juga menawarkan Share4you sebagai layanan copy
            trading. Beragam pilihan platform dan akun trading turut melengkapi
            layanan yang ditawarkan kepada penggunanya.
          </p>
        </div>
        <div className="flex w-full max-w-[441px] shrink-0 items-center justify-center rounded-2xl border border-[#E2E4EA] bg-[#F7F8FA] px-4 py-[25px]">
          <Image
            src={Logo}
            alt="Logo Markets4you"
            className="h-auto w-full max-w-[388px]"
            sizes="388px"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
