"use client";

import { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  rightSidebar?: ReactNode;
}

export default function DashboardLayout({
  children,
  rightSidebar,
}: DashboardLayoutProps) {
  return (
    <div className="flex h-[calc(100vh-var(--app-header-height,81px))] overflow-hidden">
      {/* Scrollable main area — full width, no sidebar offset */}
      <div className="flex-1 bg-background h-[calc(100vh-var(--app-header-height,81px))] overflow-y-auto">
        <div className="flex flex-col lg:flex-row w-full min-h-full">
          {/* Page content */}
          <main className="flex-1 min-w-0 px-6 sm:px-10 lg:px-16 xl:px-10 py-5 lg:py-8 pb-24 lg:pb-8">
            {children}
          </main>

          {/* Right sidebar — lg+ only */}
          {rightSidebar && (
            <>
              {/* Mobile/Tablet view - full width below main content */}
              <aside className="lg:hidden w-full px-6 sm:px-10 py-5 bg-card border-t border-border">
                <div className="flex flex-col gap-5">{rightSidebar}</div>
              </aside>

              {/* Desktop view - fixed right sidebar */}
              <aside className="hidden lg:flex flex-col w-[280px] xl:w-[450px] flex-shrink-0 gap-5 px-5 xl:px-6 py-8 border-l border-border bg-card">
                {rightSidebar}
              </aside>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
