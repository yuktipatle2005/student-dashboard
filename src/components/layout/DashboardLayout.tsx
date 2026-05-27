import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen bg-[#06070A] text-white">
      <Sidebar />

      <section className="flex-1 p-4 md:p-6 lg:p-10">
        {children}
      </section>

      <MobileNav />
    </main>
  );
}