import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import PageTransition from "./components/PageTransition";
import RouteLoading from "./components/RouteLoading";
import { loadRoute } from "./utils/routeLoaders";

// Lazy-loaded routes for code splitting & bundle performance
const Home = lazy(() => loadRoute("/"));
const About = lazy(() => loadRoute("/about"));
const Projects = lazy(() => loadRoute("/projects"));
const Contact = lazy(() => loadRoute("/contact"));
const NotFound = lazy(() => loadRoute("/not-found"));

function App() {
  const location = useLocation();
  const lenisRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const handleLoaderComplete = useCallback(() => setLoading(false), []);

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

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} />}

      <Navbar />

      <Suspense fallback={<RouteLoading />}>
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