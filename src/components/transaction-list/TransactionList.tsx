import { ChevronDown as ChevronDownIcon, Download as DownloadIcon } from "lucide-react";
import { type JSX } from "react";
import { Button } from "../button/Button";

 const TransactionList = (): JSX.Element => {
  return (
    <section className="flex flex-col sm:flex-row w-full items-start sm:items-center gap-4 sm:gap-6 pt-0 pb-4 sm:pb-6 px-0 border-b border-[#eff1f6]">
      <div className="flex flex-col items-start flex-1">
        <h2 className="font-degular-headers-3x-small font-[number:var(--degular-headers-3x-small-font-weight)] text-[#131316] text-[20px] sm:text-[length:var(--degular-headers-3x-small-font-size)] tracking-[var(--degular-headers-3x-small-letter-spacing)] leading-[var(--degular-headers-3x-small-line-height)] [font-style:var(--degular-headers-3x-small-font-style)]">
          24 Transactions
        </h2>

        <p className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
          Your transactions for the last 7 days
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center w-full sm:w-auto gap-2 sm:gap-3">
        <Button
          variant="secondary"
          className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:pl-[30px] sm:pr-5 py-3 bg-[#eff1f6] rounded-[100px] hover:bg-[#e0e3e9] h-auto"
        >
          <span className="font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-[#131316] text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)]">
            Filter
          </span>
          <ChevronDownIcon className="w-5 h-5" />
        </Button>

        <Button
          variant="secondary"
          className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:pl-[30px] sm:pr-5 py-3 bg-[#eff1f6] rounded-[100px] hover:bg-[#e0e3e9] h-auto"
        >
          <span className="font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-[#131316] text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)]">
            Export list
          </span>
          <DownloadIcon className="w-5 h-5" />
        </Button>
      </div>
    </section>
  );
};
export default TransactionList;