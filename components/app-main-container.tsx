"use client"

import { cn } from "@/lib/utils"
import { useState } from "react"

export default function AppMainContainer() {
  const [activeTab, setActiveTab] = useState<"forYou" | "following">("forYou")

  const tabs = [
    { key: "forYou", label: "For you" },
    { key: "following", label: "Following" }
  ] as const

  return (
    <main className="lg:w-[45%] md:w-[60%] sm:w-full border-x border-border sm:pb-0 pb-14">
      <div className="sticky top-0 z-20 backdrop-blur-md bg-background/80 border-b">
        <div className="flex h-14">
          {tabs.map(tab => (
            <div
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="w-1/2 flex items-center justify-center hover:bg-accent cursor-pointer"
            >
              <span
                className={cn(
                  "font-medium tracking-tight flex items-center h-full text-[15px]",
                  activeTab === tab.key && "border-b-4 border-yellow-600"
                )}
              >
                {tab.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        {activeTab === "forYou" ? (
          <div>For You Content</div>
        ) : (
          <div>Following Content</div>
        )}
      </div>
    </main>
  )
}
