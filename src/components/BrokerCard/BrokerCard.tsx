import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import InfoRow from "./InfoRow";
import type { Broker } from "@/data/brokers";

interface BrokerCardProps {
  broker: Broker;
}

const BrokerCard: FC<BrokerCardProps> = ({ broker }) => {
  return (
    <article
      className={`flex flex-col justify-between gap-6 rounded-xl border bg-white p-[25px] ${
        broker.highlight ? "border-[#20B26C]" : "border-[#E2E4EA]"
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Image
            src={broker.logo}
            alt=""
            style={{ width: broker.logoWidth }}
            className="h-auto max-h-7 object-contain"
            sizes={`${broker.logoWidth * 2}px`}
          />
          <h3 className="text-xl font-semibold leading-7 text-primary">
            {broker.name}
          </h3>
        </div>
        <p className="text-sm font-bold leading-[22px] text-[#45474B]">
          {broker.description}
        </p>
        <div className="border-y border-[#E2E4EA]">
          <InfoRow icon="/icons/home/min-deposit.svg" label="Min Deposit" value={broker.minDeposit} />
          <InfoRow icon="/icons/home/spread.svg" label="Spread" value={broker.spread} />
          <InfoRow icon="/icons/home/leverage.svg" label="Max Leverage" value={broker.maxLeverage} />
          <InfoRow icon="/icons/home/jenis-akun.svg" label="Jenis Akun" value={broker.accountTypes} />
        </div>
      </div>
      <Link
        href={broker.link}
        className="block w-full rounded-lg bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white transition-all active:scale-95"
      >
        Lihat lebih lengkap
      </Link>
    </article>
  );
};

export default BrokerCard;
