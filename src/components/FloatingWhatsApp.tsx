import { MessageCircle } from "lucide-react";
import { trackContact } from "@/lib/track";

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/919035521614?text=Hi%20Kodexa%20Tech%2C%20I%27m%20interested%20in%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kodexa Tech on WhatsApp"
      onClick={() => trackContact("whatsapp", "floating-button")}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 px-4 py-3.5 hover:scale-105 hover:shadow-2xl transition-all duration-300"
    >
      <MessageCircle className="w-6 h-6" fill="currentColor" />
      <span className="hidden sm:inline font-semibold text-sm pr-1">WhatsApp Us</span>
    </a>
  );
};

export default FloatingWhatsApp;
