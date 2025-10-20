import { type JSX } from "react";
import { Avatar, AvatarFallback } from "../../components/avatar/Avatar";
import { Button } from "../../components/button/Button";
import MainstackLogo from "../../assets//mainstack-logo.svg"
import HomeLogo from "../../assets/home.svg"
import AnalyticsLogo from "../../assets/insert-chart.svg"
import RevenueLogo from "../../assets/payments.svg"
import CRMLogo from "../../assets/group.svg"
import AppsLogo from "../../assets/widgets.svg"
import ChatLogo from "../../assets/chat.svg"
import NotificationsLogo from "../../assets/notifications.svg"
import MenuLogo from "../../assets/menu.svg"


const navigationItems = [
  {
    icon: HomeLogo,
    label: "Home",
    isActive: false,
  },
  {
    icon: AnalyticsLogo,
    label: "Analytics",
    isActive: false,
  },
  {
    icon: RevenueLogo,
    label: "Revenue",
    isActive: true,
  },
  {
    icon: CRMLogo,
    label: "CRM",
    isActive: false,
  },
  {
    icon: AppsLogo,
    label: "Apps",
    isActive: false,
  },
];
 const Navbar = (): JSX.Element => {
  return (
    <nav className="w-full bg-trashed-colorswhite80">
      <div className="mx-2 sm:mx-3.5 mt-2 sm:mt-3.5 bg-white rounded-[100px] border-2 border-solid shadow-elevation-light-mode-100 px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2">
        <img
          className="w-7 h-7 sm:w-9 sm:h-9 flex-shrink-0"
          alt="Mainstack logo"
          src={MainstackLogo}
        />

        <div className="hidden lg:flex items-center gap-3 xl:gap-5">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className={`h-auto inline-flex items-center justify-center gap-1 px-2 xl:px-3.5 py-2 rounded-[100px] ${
                item.isActive
                  ? "bg-[#131316] hover:bg-[#131316]"
                  : "bg-transparent hover:bg-transparent"
              }`}
            >
              <img className="w-5 h-5" alt={item.label} src={item.icon} />
              <span
                className={`font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)] ${
                  item.isActive ? "text-white" : "text-[#56616b]"
                }`}
              >
                {item.label}
              </span>
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            className="h-auto w-8 sm:w-10 p-2 sm:p-2.5 bg-white rounded-[100px] hover:bg-white"
          >
            <img
              className="w-4 sm:w-5 h-4 sm:h-5"
              alt="Notifications"
              src={NotificationsLogo}
            />
          </Button>

          <Button
            variant="ghost"
            className="h-auto w-8 sm:w-10 p-2 sm:p-2.5 bg-white rounded-[100px] hover:bg-white"
          >
            <img className="w-4 sm:w-5 h-4 sm:h-5" alt="Chat" src={ChatLogo} />
          </Button>

          <Button
            variant="ghost"
            className="h-auto flex items-center gap-1 sm:gap-2 pl-[5px] pr-2 sm:pr-3 py-1 bg-[#eff1f6] rounded-[100px] hover:bg-[#eff1f6]"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8">
              <img
                className="absolute top-0 left-0 w-7 h-7 sm:w-8 sm:h-8"
                alt="Avatars"
                src="/avatars.svg"
              />
              <div className="absolute top-0 left-0 w-7 h-7 sm:w-8 sm:h-8 rounded-2xl bg-[linear-gradient(139deg,rgba(92,102,112,1)_0%,rgba(19,19,22,1)_100%)]" />
              <Avatar className="absolute top-0 left-0 w-7 h-7 sm:w-8 sm:h-8">
                <AvatarFallback className="bg-transparent font-degular-subtitle-7x-small font-[number:var(--degular-subtitle-7x-small-font-weight)] text-[length:var(--degular-subtitle-7x-small-font-size)] tracking-[var(--degular-subtitle-7x-small-letter-spacing)] leading-[var(--degular-subtitle-7x-small-line-height)] [font-style:var(--degular-subtitle-7x-small-font-style)] bg-[linear-gradient(137deg,rgba(255,255,255,1)_0%,rgba(242,243,245,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]">
                  OJ
                </AvatarFallback>
              </Avatar>
            </div>
            <img className="w-5 h-5 sm:w-6 sm:h-6" alt="Menu" src={MenuLogo} />
          </Button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar; 