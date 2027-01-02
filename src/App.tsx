import { lazy, Suspense } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import RouteMeta from "./components/RouteMeta";
import { GA4PageViewTracker } from "./components/GA4PageViewTracker";

// The home page is bundled eagerly so first paint doesn't wait on a second
// request; the other routes load on demand.
const Guide = lazy(() => import("./pages/Guide"));
const BookSession = lazy(() => import("./pages/BookSession"));
const Schedule = lazy(() => import("./pages/Schedule"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center" role="status">
    <span className="sr-only">Loading…</span>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
        <MotionConfig reducedMotion="user">
          <Sonner />
          <BrowserRouter>
            {/* RouteMeta runs before the tracker so page views carry the new title. */}
            <RouteMeta />
            <GA4PageViewTracker />
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/guide" element={<Guide />} />
                <Route path="/book-session" element={<BookSession />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <BackToTop />
          </BrowserRouter>
        </MotionConfig>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
