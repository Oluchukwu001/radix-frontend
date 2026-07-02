import { Sidebar } from "@/src/admin/shared/components/Sidebar";
import { TopNav } from "@/src/admin/shared/components/TopNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <TopNav />
        <main className="flex-1 overflow-y-auto bg-neutral-900 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}