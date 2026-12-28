import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import Landing from "./pages/Landing";
import VeyraFieldCase from "./pages/VeyraFieldCase";
import VeyraTechnology from "./pages/VeyraTechnology";
import Research from "./pages/Research";
import Conversations from "./pages/Conversations";
import About from "./pages/About";
import Engineering from "./pages/Engineering";
import Blog from "./pages/Blog";
import BlogSection from "./pages/BlogSection";
import ArticlePage from "./pages/ArticlePage";
import Contact from "./pages/Contact";
import Data from "./pages/Data";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/veyra" element={<Landing />} />
          <Route path="/veyra/evaluation" element={<Navigate to="/veyra" replace />} />
          <Route path="/veyra/field-case" element={<VeyraFieldCase />} />
          <Route path="/veyra/technology" element={<VeyraTechnology />} />
          <Route path="/data" element={<Data />} />
          <Route path="/research" element={<Research />} />
          <Route path="/conversations" element={<Conversations />} />
          <Route path="/about" element={<About />} />
          <Route path="/engineering" element={<Engineering />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:section" element={<BlogSection />} />
          <Route path="/blog/:section/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
