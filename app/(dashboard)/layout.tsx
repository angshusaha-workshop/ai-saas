import Navbar from "@/components/navbar";
import ProModal from "@/components/pro-modal";
import Sidebar from "@/components/sidebar";
import { getApiLimitCount } from "@/lib/api-limit";
import { checkSubscription } from "@/lib/subscription";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [apiLimitCount, isPro] = await Promise.all([
    getApiLimitCount(),
    checkSubscription(),
  ]);

  return (
    <div className="relative h-full">
      <div className="hidden h-full bg-gray-900 md:fixed md:inset-y-0 md:flex md:w-72 md:flex-col">
        <Sidebar apiLimitCount={apiLimitCount} isPro={isPro} />
      </div>
      <main className="md:pl-72">
        <Navbar apiLimitCount={apiLimitCount} isPro={isPro} />
        {children}
      </main>
      <ProModal />
    </div>
  );
}