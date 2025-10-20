import type { JSX } from "react";
import { Button } from "../../components/button/Button";
import Navbar from "../../components/navbar/Navbar";
import ActionItems from "../../components/action-items/ActionItems";
import BalanceSection from "../../components/balance-section/BalanceSection";
import Chart from "../../components/chart/Chart";
import TransactionList from "../../components/transaction-list/TransactionList";
import Summary from "../../components/summary/Summary";
import Line from "../../assets/line-29.svg"
import ProductIcons2 from "../../assets/product-icons-2.svg"
import ProductIcons from "../../assets/product-icons.svg"
import ProductIcons3 from "../../assets/product-icons-3.svg"
import ProductIcons1 from "../../assets/product-icons-1.svg"



const navigationIcons = [
  { src: ProductIcons2, alt: "Product icons" },
  { src: ProductIcons, alt: "Product icons" },
  { src: ProductIcons3, alt: "Product icons" },
  { src: ProductIcons1, alt: "Product icons" },
];

const Balance = (): JSX.Element => {
  return (
    <div className="relative w-full min-h-screen bg-trashed-colorswhite80 overflow-x-hidden">
      <Navbar/>

      <div className="flex">
        <aside className="hidden xl:block fixed left-4 top-[310px] z-10">
          <nav className="inline-flex flex-col items-start gap-1 p-1 bg-white rounded-[100px] shadow-app-bar">
            {navigationIcons.map((icon, index) => (
              <Button
                key={index}
                variant="ghost"
                size="icon"
                className="h-auto p-2 rounded-[100px] hover:bg-accent"
              >
                <img className="w-6 h-6" alt={icon.alt} src={icon.src} />
              </Button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 w-full">
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
            <div className="flex-1 min-w-0">
              <BalanceSection />
              <div className="relative my-4 sm:my-6">
                <img
                  className="w-full max-w-[765px] h-auto"
                  alt="Line"
                  src={Line}
                />
              </div>
              <ActionItems />
            </div>

            <aside className="w-full lg:w-auto lg:min-w-[271px]">
              <Chart />
            </aside>
          </div>

          <div className="px-3 sm:px-4 lg:px-8 pb-6 sm:pb-8">
            <TransactionList />
            <div className="mt-6">
              <Summary />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
export default Balance;
