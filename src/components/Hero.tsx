import { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MessageCircle, MapPin } from "lucide-react";
import { trackContact } from "@/lib/track";

// Decorative background — deferred and code-split so it never blocks the
// Largest Contentful Paint. It mounts only after the browser is idle.
const EnergyField = lazy(() => import("./EnergyField"));

const Hero = () => {
  const [showEffects, setShowEffects] = useState(false);

  useEffect(() => {
    const glow = document.querySelector(".cursor-glow") as HTMLElement;
    const moveGlow = (e: MouseEvent) => {
      if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  // Defer the heavy animated background until after first paint / idle so it
  // doesn't compete with FCP/LCP or inflate Total Blocking Time on mobile.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const start = () => setShowEffects(true);
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(start);
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const t = setTimeout(start, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero relative min-h-screen flex items-center overflow-hidden pt-20 bg-gradient-to-br from-purple-950 via-black to-purple-950">
      {/* AI Energy Thunder Background — deferred until idle (see effect above) */}
      {showEffects && (
        <Suspense fallback={null}>
          <EnergyField />
        </Suspense>
      )}
      
      {/* Aurora Glow Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[1200px] h-[1200px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              background: "radial-gradient(circle at 30% 30%, #7a5cff33, transparent 60%), radial-gradient(circle at 70% 60%, #9f6bff33, transparent 60%)",
              filter: "blur(120px)",
              animation: "auroraMove 18s ease-in-out infinite alternate"
            }}
          />
        </div>
      </div>

      {/* Floating Glass Shapes */}
      <div className="glow-shape shape1"></div>
      <div className="glow-shape shape2"></div>

      {/* Cursor Glow Effect */}
      <div className="cursor-glow"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-muted-foreground mb-6"
          >
            <MapPin className="w-3.5 h-3.5 text-purple-400" />
            Bangalore — Serving All of India
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Web Development, AI Automation{" "}
            <span className="gradient-text">& AI Agents Company in Bangalore</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Kodexa Tech builds high-performance websites, custom software, AI automation
            systems, and AI agents that grow your business — for startups and companies
            across Bangalore and India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="https://wa.me/919035521614?text=Hi%20Kodexa%20Tech%2C%20I%27d%20like%20a%20free%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp", "hero")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              Get a Free Consultation
            </a>
            <Link
              to="/services"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-purple-500 text-purple-400 font-semibold rounded-lg hover:bg-purple-500 hover:text-white transform hover:-translate-y-1 transition-all duration-300"
            >
              Explore Our Services
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-6 text-sm text-muted-foreground"
          >
            Free consultation · Response within a few hours ·{" "}
            <a
              href="tel:+919035521614"
              onClick={() => trackContact("phone", "hero")}
              className="text-purple-400 hover:text-purple-300 underline underline-offset-4"
            >
              Call +91 90355 21614
            </a>
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
