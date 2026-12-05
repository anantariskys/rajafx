import BrokerCard from "@/components/BrokerCard/BrokerCard";
import brokers from "@/data/brokers";

const Broker = () => {
  return (
    <section className="bg-white py-10">
      <div className="container space-y-8">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.5px] text-primary md:text-4xl md:leading-[44px]">
            Broker Pilihan Kami
          </h2>
          <p className="mx-auto max-w-[576px] text-sm font-bold leading-[22px] text-[#45474B]">
            Tiga broker internasional dengan pilihan instrumen, platform, dan
            spesifikasi akun yang dapat disesuaikan dengan profil trading Anda.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {brokers.map((item) => (
            <BrokerCard key={item.id} broker={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Broker;
