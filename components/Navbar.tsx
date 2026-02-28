"use client";

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/constants/navigation";
import Link from "next/link";
import { RiBankCardLine, RiMoreFill, RiSettings2Line, RiTeamLine } from "@remixicon/react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col items-center lg:items-start gap-1.5">
      {
        NAV_ITEMS.map(it => (
          <Link
            key={it.href}
            href={it.href}
            className="flex items-center gap-3 p-3 rounded-full cursor-pointer hover:bg-accent focus:outline-2"
          >
            <it.icon size={22} />
            <span className="text-lg hidden lg:block tracking-tight">
              {it.label}
            </span>
          </Link>
        ))
      }

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="flex items-center gap-3 p-3 rounded-full cursor-pointer hover:bg-accent mt-1.5"
          >
            <RiMoreFill size={22} />
            <span className="text-lg hidden lg:block tracking-tight">
              More
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-[20rem] py-1.5">
          <DropdownMenuGroup className="space-y-1">
            <DropdownMenuItem className="gap-2.5 py-2.5 px-4">
              <RiBankCardLine size={22} />
              <span className="text-[16px] tracking-tight">
                Billing
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2.5 py-2.5 px-4">
              <RiTeamLine size={22} />
              <span className="text-[16px] tracking-tight">
                Team
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2.5 py-2.5 px-4">
              <RiSettings2Line size={22} />
              <span className="text-[16px] tracking-tight">
                Settings and privacy
              </span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  )
}
