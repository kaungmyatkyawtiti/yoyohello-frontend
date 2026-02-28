"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  RiSparklingLine,
  RiLogoutBoxRLine,
  RiExpandUpDownLine,
  RiUserAddLine,
} from "@remixicon/react"

const user = {
  name: "Kaung Myat Kyaw",
  email: "kmktiti2003@gmail.com",
  avatar: ""
}

export function NavUser() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="p-3 flex items-center gap-3 hover:bg-accent data-[state=open]:bg-accent rounded-full"
        >
          <Avatar className="h-10 w-10 rounded-full">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="rounded-lg bg-gray-600 text-white">CN</AvatarFallback>
          </Avatar>
          <div className="hidden lg:grid flex-1 text-left text-sm leading-tight gap-1">
            <span className="truncate font-semibold text-[15px]">{user.name}</span>
            <span className="truncate text-xs text-foreground/80">{user.email}</span>
          </div>
          <RiExpandUpDownLine size={20} className="hidden lg:block ml-auto" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-56 rounded-lg"
        align="end"
        sideOffset={4}
      >
        <DropdownMenuGroup>
          <DropdownMenuItem className="py-2 text-[15px]">
            <RiSparklingLine />
            Upgrade to Pro
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup className="space-y-1">
          <DropdownMenuItem className="py-2 text-[15px]">
            <RiUserAddLine />
            Add an account
          </DropdownMenuItem>
          <DropdownMenuItem className="py-2 text-[15px]">
            <RiLogoutBoxRLine />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
