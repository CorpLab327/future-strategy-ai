import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import RobotArena from "./pages/RobotArena";
import Robots from "./pages/Robots";
import Technology from "./pages/Technology";
import OemOdm from "./pages/OemOdm";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import BlogPost from "./pages/BlogPost";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminPosts from "./pages/admin/AdminPosts";
import AdminEditor from "./pages/admin/AdminEditor";
import { RequireAdmin } from "./blog/admin";
import { Navigate } from "react-router-dom";
import Privacy from "./pages/Privacy";
import ScrollToTop from "./components/ScrollToTop";
import { LanguageProvider } from "./contexts/LanguageContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/robot-arena" element={<RobotArena />} />
            <Route path="/robots" element={<Robots />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/oem-odm" element={<OemOdm />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/category/:category" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<Navigate to="/admin/posts" replace />} />
            <Route path="/admin/posts" element={<RequireAdmin><AdminPosts /></RequireAdmin>} />
            <Route path="/admin/posts/:id" element={<RequireAdmin><AdminEditor /></RequireAdmin>} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<Index />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
