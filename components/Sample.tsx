import {
  Home,
  Search,
  Bell,
  Mail,
  Bookmark,
  User,
  MoreHorizontal,
  Feather,
} from "lucide-react";
import SidebarBanner from "./sidebar-banner";
import { ModeToggle } from "./ModeToggle";
import AppMainContainer from "./app-main-container";

const TwitterClone = () => {
  return (
    <div className="flex">
      <SidebarBanner />
      <AppMainContainer />
      {/* <ModeToggle /> */}
    </div>
  );
};

const Tweet = () => (
  <div className="p-4 border-b border-base-content/10 hover:bg-base-content/5 transition cursor-pointer">
    <div className="flex gap-3">
      <div className="w-12 h-12 bg-neutral rounded-full shrink-0" />
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-bold hover:underline">John Doe</span>
          <span className="opacity-50">@johndoe · 2h</span>
        </div>
        <p className="text-[15px] leading-normal">
          This layout now uses the CSS variables from your DaisyUI/Tailwind stylesheet.
          It supports both light and dark mode automatically! 🚀
        </p>
      </div>
    </div>
  </div>
);

const Card = ({ title, children }) => (
  <div className="bg-base-200 rounded-2xl p-4 space-y-3">
    <h2 className="text-xl font-extrabold px-2">{title}</h2>
    {children}
    <button className="text-primary text-sm px-2 hover:underline">Show more</button>
  </div>
);

export default TwitterClone;
