import Navbar from "./Navbar";
import { NavUser } from "./NavUser";
import PostingButton from "./PostingButton";
import YoyoLogo from "./YoyoLogo";

export default function SidebarBanner() {
  return (
    <header
      className="lg:w-[25%] w-[14%] hidden sm:flex flex-col items-center border-r border-border h-screen overflow-y-auto"
    >
      <div className="flex flex-col gap-2 sticky top-0 flex-1 w-fit py-4">
        <YoyoLogo />

        <Navbar />

        <PostingButton />

        {/* Profile Section */}
        <div className="mt-auto">
          <NavUser />
        </div>
      </div>
    </header>
  )
}
