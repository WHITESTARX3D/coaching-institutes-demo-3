import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { AppProvider } from "./lib/store";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ModalHost from "./components/ModalHost";
import FloatingBooks from "./components/FloatingBooks";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Mentors from "./pages/Mentors";
import Results from "./pages/Results";
import Assessment from "./pages/Assessment";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

/** Fades + lifts each page in on navigation. */
function AnimatedRoutes() {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-in">
      <Routes location={pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/results" element={<Results />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        {/* scroll-reactive floating books, painted behind every light section */}
        <FloatingBooks />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 pt-28">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
        <ModalHost />
      </HashRouter>
    </AppProvider>
  );
}
