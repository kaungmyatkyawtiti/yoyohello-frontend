import { RiPenNibFill } from "@remixicon/react";
import { Button } from "./ui/button";

export default function PostingButton() {
  return (
    <Button
      className="mt-2 bg-yellow-600 hover:bg-yellow-600/85 text-white font-semibold lg:w-full text-lg h-12 rounded-full w-12 mx-auto"
    >
      <RiPenNibFill size={30} className="lg:hidden" />
      <span className="hidden lg:inline">Post</span>
    </Button>
  )
}

