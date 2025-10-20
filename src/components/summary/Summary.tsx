import type { JSX } from "react";
import CallReceivedLogo from "../../assets/call-received.svg";
import CallReceivedLogo1 from "../../assets/call-received-1.svg"
import CallMadeIcon from "../../assets/call-made-1.svg"
import CallReceivedLogo3 from "../../assets/call-received-3.svg"
import CallReceivedLogo4 from "../../assets/call-received-4.svg"
import CallMadeLogo from "../../assets/call-made.svg"

const transactionData = [
  {
    id: 1,
    title: "Psychology of Money",
    subtitle: "Roy Cash",
    amount: "USD 600",
    date: "Apr 03,2022",
    type: "received",
    icon: CallReceivedLogo,
  },
  {
    id: 2,
    title: "Buy me a coffee",
    subtitle: "Jonathan Smart",
    amount: "USD 100",
    date: "Apr 02,2022",
    type: "received",
    icon: CallReceivedLogo,
  },
  {
    id: 3,
    title: "How to build an online brand",
    subtitle: "Delvan Ludacris",
    amount: "USD 100",
    date: "Apr 02,2022",
    type: "received",
    icon: CallReceivedLogo1,
  },
  {
    id: 4,
    title: "Cash withdrawal",
    subtitle: "Successful",
    amount: "USD 3000.33",
    date: "Apr 01,2022",
    type: "withdrawal",
    status: "successful",
    icon: CallMadeIcon,
  },
  {
    id: 5,
    title: "Support my outreach",
    subtitle: "Shawn Kane",
    amount: "USD 400",
    date: "Apr 02,2022",
    type: "received",
    icon: CallReceivedLogo4,
  },
  {
    id: 6,
    title: "Cash withdrawal",
    subtitle: "Pending",
    amount: "USD 1004.44",
    date: "Apr 01,2022",
    type: "withdrawal",
    status: "pending",
    icon: CallMadeLogo,
  },
  {
    id: 7,
    title: "Learn how to pitch your idea",
    subtitle: "Dujon Jericho",
    amount: "USD 500",
    date: "Apr 02,2022",
    type: "received",
    icon: CallReceivedLogo3,
  },
];

export const Summary = (): JSX.Element => {
  return (
    <section className="flex flex-col gap-4 sm:gap-6 w-full">
      {transactionData.map((transaction) => (
        <div key={transaction.id} className="flex items-center gap-3 sm:gap-4 w-full">
          <div
            className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl sm:rounded-3xl flex-shrink-0 ${
              transaction.type === "received"
                ? "bg-trashed-colorsjade100"
                : "bg-trashed-colorsred100"
            }`}
          >
            <img
              className="w-4 h-4 sm:w-5 sm:h-5"
              alt={
                transaction.type === "received" ? "Call received" : "Call made"
              }
              src={transaction.icon}
            />
          </div>

          <div className="flex flex-col justify-between min-w-0 flex-1">
            <div className="font-degular-paragraph-x-small font-[number:var(--degular-paragraph-x-small-font-weight)] text-[#131316] text-[14px] sm:text-[length:var(--degular-paragraph-x-small-font-size)] tracking-[var(--degular-paragraph-x-small-letter-spacing)] leading-[var(--degular-paragraph-x-small-line-height)] [font-style:var(--degular-paragraph-x-small-font-style)] truncate">
              {transaction.title}
            </div>

            <div
              className={`font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)] ${
                transaction.status === "successful"
                  ? "text-trashed-colorsjade400"
                  : transaction.status === "pending"
                    ? "text-trashed-colorsyellow400"
                    : "text-[#56616b]"
              }`}
            >
              {transaction.subtitle}
            </div>
          </div>

          <div className="flex flex-col items-end justify-end gap-0.5 sm:gap-1 flex-shrink-0">
            <div className="[font-family:'Degular-Bold',Helvetica] font-bold text-[#131316] text-sm sm:text-base text-right tracking-[-0.40px] leading-5 sm:leading-6 whitespace-nowrap">
              {transaction.amount}
            </div>

            <div className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[12px] sm:text-[length:var(--degular-paragraph-XX-small-font-size)] text-right tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)] whitespace-nowrap">
              {transaction.date}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};
export default Summary;