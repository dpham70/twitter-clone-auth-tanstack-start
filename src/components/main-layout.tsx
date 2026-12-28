import { useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = useLocation({ select: (location) => location.pathname });
  // Each page saves its own scroll position. Fixed on mount, because the
  // location changes before the page being left has unmounted.
  const [scrollId] = useState(pathname);

  return (
    <div className="flex h-dvh flex-col bg-background md:flex-row">
      <Sidebar />
      <main
        data-scroll-restoration-id={scrollId}
        className="min-h-0 min-w-0 flex-1 overflow-y-auto"
      >
        <div className="max-w-2xl mx-auto">{children}</div>
      </main>
      <div className="hidden w-80 shrink-0 border-l border-border bg-background p-6 xl:block">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">What&apos;s happening</h3>
          <div className="space-y-3">
            <div className="p-4 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground">
                Technology · Trending
              </p>
              <p className="font-semibold">#NextJS</p>
              <p className="text-sm text-muted-foreground">12.5K posts</p>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground">
                Technology · Trending
              </p>
              <p className="font-semibold">#React</p>
              <p className="text-sm text-muted-foreground">8.2K posts</p>
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
