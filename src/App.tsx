import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import QuemSomos from "./pages/QuemSomos";
import ComoFunciona from "./pages/ComoFunciona";
import Especialidades from "./pages/Especialidades";
import Simulacao from "./pages/Simulacao";
import FAQ from "./pages/FAQ";
import DespesasMedicas from "./pages/DespesasMedicas";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/quem-somos" element={<QuemSomos />} />
          <Route path="/como-funciona" element={<ComoFunciona />} />
          <Route path="/especialidades" element={<Especialidades />} />
          <Route path="/especialidades/:slug" element={<Especialidades />} />
          <Route path="/simulacao" element={<Simulacao />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/despesas-medicas" element={<DespesasMedicas />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
