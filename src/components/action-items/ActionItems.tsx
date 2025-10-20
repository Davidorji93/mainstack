import  { type JSX } from "react";
import { Separator } from "../separator/Separator";

export const ActionItems = (): JSX.Element => {
  return (
    <section className="w-full relative">
      <Separator className="w-full" />

      <div className="flex items-center justify-between mt-[15px]">
        <div className="h-4 flex items-center justify-center font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] whitespace-nowrap [font-style:var(--degular-paragraph-XX-small-font-style)]">
          Apr 1 ,&nbsp;&nbsp;2022
        </div>

        <div className="h-6 flex items-center justify-center font-degular-paragraph-x-small font-[number:var(--degular-paragraph-x-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-x-small-font-size)] text-right tracking-[var(--degular-paragraph-x-small-letter-spacing)] leading-[var(--degular-paragraph-x-small-line-height)] whitespace-nowrap [font-style:var(--degular-paragraph-x-small-font-style)]">
          Apr 30 ,&nbsp;&nbsp;2022
        </div>
      </div>
    </section>
  );
};
export default ActionItems;