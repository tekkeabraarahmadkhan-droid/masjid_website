import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import HifzProgram from "./pages/HifzProgram";
import AICUProgram from "./pages/AICUProgram";
import Admissions from "./pages/Admissions";
import PrayerTimes from "./pages/PrayerTimes";
import StudentSuccess from "./pages/StudentSuccess";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import IntermediateProgram from "./pages/IntermediateProgram";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./components/theme-provider";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider defaultTheme="light" storageKey="masjid-theme">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/hifz-program" element={<HifzProgram />} />
            <Route path="/aicu-program" element={<AICUProgram />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/prayer-times" element={<PrayerTimes />} />
            <Route path="/success-stories" element={<StudentSuccess />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/intermediate-program" element={<IntermediateProgram />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
