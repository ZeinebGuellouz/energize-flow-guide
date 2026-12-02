
import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import About from "./pages/About.tsx";
import Herbalife from "./pages/Herbalife.tsx";
import Pricing from "./pages/Pricing.tsx";
import Contact from "./pages/Contact.tsx";
import Blog from "./pages/Blog.tsx";
import BlogArticle from "./pages/BlogArticle.tsx";
import LegalNotice from "./pages/LegalNotice.tsx";
import Privacy from "./pages/Privacy.tsx";

// Charger l'administration séparément des pages publiques.
const Admin = lazy(() => import("./pages/Admin.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <Routes>
          <Route path="/" element={<Index />} />

          <Route
            path="/a-propos"
            element={<About />}
          />

          <Route
            path="/services-ems"
            element={<Navigate to="/" replace />}
          />

          <Route path="/nutrition" element={<Herbalife />} />
          <Route path="/tarifs" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />

          <Route
            path="/blog/:slug"
            element={<BlogArticle />}
          />

          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
                    Chargement de l'espace administrateur...
                  </div>
                }
              >
                <Admin />
              </Suspense>
            }
          />

          <Route path="/mentions-legales" element={<LegalNotice />} />
          <Route path="/confidentialite" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Analytics />
        <SpeedInsights />
      </TooltipProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
