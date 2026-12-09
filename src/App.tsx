import { useEffect, useRef } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { trackPageView } from "@/lib/tracking";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import { queryClient } from "@/lib/queryClient";
import Home from "./pages/Home";
import Imoveis from "./pages/Imoveis";
import ImovelDetail from "./pages/ImovelDetail";
import Anuncie from "./pages/Anuncie";
import Avaliacao from "./pages/Avaliacao";
import CasasVenda from "./pages/CasasVenda";
import Aluguel from "./pages/Aluguel";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";
import Servicos from "./pages/Servicos";
import ServicoPage from "./pages/ServicoPage";
import { servicos } from "./data/servicos";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminImoveis from "./pages/admin/AdminImoveis";
import PropertyForm from "./pages/admin/PropertyForm";
import AdminLeads from "./pages/admin/AdminLeads";
import ResetPassword from "./pages/admin/ResetPassword";


function ScrollToTop() {
  const { pathname } = useLocation();
  const primeira = useRef(true);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (primeira.current) primeira.current = false;
    else trackPageView();
  }, [pathname]);
  return null;
}

function RecoveryRedirect() {
  const location = useLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("type=recovery") && location.pathname !== "/admin/redefinir-senha") {
      window.location.replace(`/admin/redefinir-senha${hash}`);
    }
  }, [location.pathname]);
  return null;
}

function PublicLayout() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/imoveis" element={<Imoveis />} />
          <Route path="/imovel/:id" element={<ImovelDetail />} />
          <Route path="/anuncie" element={<Anuncie />} />
          <Route path="/avaliacao" element={<Avaliacao />} />
          <Route path="/casas-para-alugar-vargem-grande-do-sul" element={<Aluguel />} />
          <Route path="/casas-a-venda-vargem-grande-do-sul" element={<CasasVenda />} />
          <Route path="/servicos" element={<Servicos />} />
          {servicos.map((s) => (
            <Route key={s.slug} path={`/${s.slug}`} element={<ServicoPage slug={s.slug} />} />
          ))}
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

/** Rotas e provedores do site, compartilhados pelo navegador e pela pré-renderização. */
export function AppRoutes({ client }: { client: QueryClient }) {
  return (
    <QueryClientProvider client={client}>
      <TooltipProvider>
        <Sonner />
        <AdminAuthProvider>
          <ScrollToTop />
          <RecoveryRedirect />
          <Routes>
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/redefinir-senha" element={<ResetPassword />} />
            <Route path="/admin/*" element={<AdminLayout />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="imoveis" element={<AdminImoveis />} />
              <Route path="imoveis/novo" element={<PropertyForm />} />
              <Route path="imoveis/editar/:id" element={<PropertyForm />} />
              <Route path="leads" element={<AdminLeads />} />
            </Route>
            <Route path="/*" element={<PublicLayout />} />
          </Routes>
        </AdminAuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

const App = () => (
  <BrowserRouter>
    <AppRoutes client={queryClient} />
  </BrowserRouter>
);

export default App;
