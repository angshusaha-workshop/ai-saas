import { UserButton } from "@clerk/nextjs";

import MobileSidebar from "@/components/mobile-sidebar";

export default function Navbar({
  apiLimitCount = 0,
  isPro = false,
}: {
  apiLimitCount?: number;
  isPro?: boolean;
}) {
  return (
    <div className="flex items-center p-4">
      <MobileSidebar apiLimitCount={apiLimitCount} isPro={isPro} />
      <div className="flex w-full justify-end">
        <UserButton />
      </div>
    </div>
  );
}