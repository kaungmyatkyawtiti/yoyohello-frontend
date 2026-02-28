import { NavItem } from "@/types/navigation";
import { RiHome3Fill } from "@remixicon/react";
import {
  Search,
  Bell,
  Mail,
  Bookmark,
  User,
} from "lucide-react";

export const NAV_ITEMS: NavItem[] = [
  { icon: RiHome3Fill, label: "Home", href: "/" },
  { icon: Search, label: "Explore", href: "/explore" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
  { icon: Mail, label: "Messages", href: "/messages" },
  { icon: Bookmark, label: "Bookmarks", href: "/bookmarks" },
  { icon: User, label: "Profile", href: "/profile" },
];
