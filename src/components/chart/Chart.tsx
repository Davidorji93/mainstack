import type { JSX } from "react";
import InfoIcon from "../../assets/info.svg"
import InfoIcon1 from "../../assets/info-3.svg"


const metricsData = [
  {
    label: "Ledger Balance",
    value: "USD 0.00",
    icon: InfoIcon,
  },
  {
    label: "Total Payout",
    value: "USD 55,080.00",
    icon: InfoIcon1,
  },
  {
    label: "Total Revenue",
    value: "USD 175,580.00",
    icon: InfoIcon,
  },
  {
    label: "Pending Payout",
    value: "USD 0.00",
    icon: InfoIcon1,
  },
];

export const Chart = (): JSX.Element => {
  return (
    <section className="grid grid-cols-2 sm:grid-cols-2 lg:flex lg:flex-col gap-6 sm:gap-8 w-full lg:w-auto">
      {metricsData.map((metric, index) => (
        <div
          key={index}
          className="flex flex-col w-full lg:w-[271px] items-start gap-2"
        >
          <div className="flex items-center gap-2 self-stretch w-full">
            <div className="flex items-start lg:items-center lg:justify-center flex-1 font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
              {metric.label}
            </div>
            <img className="w-5 h-5 flex-shrink-0" alt="Info" src={metric.icon} />
          </div>
          <div className="self-stretch text-[22px] sm:text-[length:var(--degular-headers-XX-small-font-size)] tracking-[var(--degular-headers-XX-small-letter-spacing)] leading-[var(--degular-headers-XX-small-line-height)] flex items-center lg:justify-center font-degular-headers-XX-small font-[number:var(--degular-headers-XX-small-font-weight)] text-[#131316] [font-style:var(--degular-headers-XX-small-font-style)]">
            {metric.value}
          </div>
        </div>
      ))}
    </section>
  );
};
export default Chart;