import { Suspense, lazy } from "react";
// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RouteTracker from "./RouteTracker";
import Index from "./pages/Index";

// Lazy load secondary routes
const Qr = lazy(() => import("./components/Qr"));
const TermsAndConditions = lazy(() => import("./pages/TermAndCondition"));
const PrivacyAndPolicy = lazy(() => import("./pages/PrivacyAndPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ConsultationPage = lazy(() => import("./pages/ConsultationPage"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudiesPage"));
const CaseStudyDetailPage = lazy(() => import("./pages/CaseStudyDetailPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const WhyChooseUsPage = lazy(() => import("./pages/WhyChooseUsPage"));
const AboutUsPage = lazy(() => import("./pages/AboutUsPage"));



const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      gcTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const App = () => {

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* <Toaster />
        <Sonner /> */}
        <BrowserRouter>
          <RouteTracker /> 
          <Suspense fallback={
            <div className="min-h-screen bg-custom-dark flex items-center justify-center">
              <div className="animate-pulse text-custom-primary">Loading...</div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/consultation" element={<ConsultationPage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/case-studies/:id" element={<CaseStudyDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/terms-and-conditons" element={<TermsAndConditions />} />
              <Route path="/privacy-and-policy" element={<PrivacyAndPolicy />} />

              <Route path="/qr" element={<Qr />} />
              <Route path="/testimonials" element={<Index scrollTo="testimonials" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;