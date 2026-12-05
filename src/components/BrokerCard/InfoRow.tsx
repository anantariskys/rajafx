import Image from "next/image";
import React, { FC } from "react";

const InfoRow: FC<{ icon: string; label: string; value: string }> = ({
  icon,
  label,
  value,
}) => (
  <div className="flex items-center justify-between gap-4 border-t border-[#E2E4EA] py-2.5 first:border-t-0">
    <div className="flex items-center gap-2">
      <Image src={icon} alt="" width={16} height={16} />
      <p className="text-sm font-bold leading-[22px] text-[#45474B]">{label}</p>
    </div>
    <p className="font-semibold text-primary">{value}</p>
  </div>
);

export default InfoRow;
