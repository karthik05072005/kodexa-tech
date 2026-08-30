import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

// Lazy load page components
const Index = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const Team = lazy(() => import("./pages/Team"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const WebDevelopment = lazy(() => import("./pages/services/WebDevelopment"));
const SoftwareDevelopment = lazy(() => import("./pages/services/SoftwareDevelopment"));
const AIAutomation = lazy(() => import("./pages/services/AIAutomation"));
const AIAgents = lazy(() => import("./pages/services/AIAgents"));
const IndustryRoute = lazy(() => import("./pages/IndustryRoute"));

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/web-development-bangalore" element={<WebDevelopment />} />
            <Route path="/services/custom-software-development-bangalore" element={<SoftwareDevelopment />} />
            <Route path="/services/ai-automation-bangalore" element={<AIAutomation />} />
            <Route path="/services/ai-agents-bangalore" element={<AIAgents />} />
            <Route path="/industries/:slug" element={<IndustryRoute />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <FloatingWhatsApp />
      </BrowserRouter>
  </TooltipProvider>
);

export default App;
