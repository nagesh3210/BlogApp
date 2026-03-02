import LeftSideNav from "@/components/ui/comp/LefSIdeNav";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <LeftSideNav />

      {/* 🔥 THIS IS THE FIX */}
      <main className="flex-1 overflow-y-auto bg-slate-50">
        {children}
      </main>
    </div>
  );
}