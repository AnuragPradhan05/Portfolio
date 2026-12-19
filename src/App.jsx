import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import PageTransition from "./components/PageTransition";

// Lazy-loaded routes for code splitting & bundle performance
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const location = useLocation();
  const lenisRef = useRef(null);

  const [loading, setLoading] = useState(true);

  // Initialize Lenis once for smooth wheel, touch, keyboard, and anchor scrolling
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.09,
      smoothWheel: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      prevent: (node) =>
        Boolean(node.closest?.("input, textarea, [data-lenis-prevent]")),
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset Lenis and scroll to the top on route change
  useEffect(() => {
    const lenis = lenisRef.current;

    if (lenis) {
      lenis.reset();
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // Show loader first
  if (loading) {
    return <Loader onComplete={() => setLoading(false)} />;
  }

  // Show main site after loader
  return (
    <>
      <Navbar />

      <Suspense fallback={null}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <About />
                </PageTransition>
              }
            />
            <Route
              path="/projects"
              element={
                <PageTransition>
                  <Projects />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />
            <Route
              path="*"
              element={
                <PageTransition>
                  <NotFound />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </Suspense>

      <Footer />
    </>
  );
}

export default App;