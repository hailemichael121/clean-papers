"use client";

import { useEffect, useState } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/toaster";
import { SessionChecker } from "@/components/session-checker";
import { ErrorBoundary } from "@/components/error-boundary";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { Navigation } from "@/components/navigation";

export function Providers({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SessionChecker />
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <Navigation />
          <main className="flex-1">{children}</main>
        </Suspense>
      </ErrorBoundary>
      <Toaster />
    </ThemeProvider>
  );
}
