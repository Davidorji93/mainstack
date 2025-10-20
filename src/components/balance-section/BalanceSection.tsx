
import { Button } from "../button/Button";

const Balance = () => {
  return (
    <section className="flex flex-col sm:flex-row items-start sm:items-end gap-0 sm:gap-1">
      <div className="flex flex-col items-start flex-1">
        <div className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)] mb-1">
          Available Balance
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[40px] sm:text-[44px] font-extrabold tracking-tight leading-tight text-[#131316]">
            USD 120,500.00
          </span>
          <Button className="ml-6 text-white bg-[#131316] hover:bg-[#131316]/90 rounded-[100px] px-5 sm:px-6 py-2 sm:py-2.5 h-auto">
            <span className="font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-white text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)]">
              Withdraw
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Balance;
