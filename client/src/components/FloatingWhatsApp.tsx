import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const whatsappNumber = "5511999999999"; // Alterar para seu número real
  const whatsappMessage = "Olá! Gostaria de saber mais sobre o kit de limpeza de ouvido em silicone.";

  useEffect(() => {
    // Mostrar botão após 2 segundos
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
  };

  if (!isVisible) return null;

  return (
    <div className="floating-whatsapp animate-bounce">
      <button
        onClick={handleWhatsApp}
        className="relative group"
        title="Falar no WhatsApp"
      >
        {/* Botão Principal */}
        <div className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95">
          <MessageCircle size={32} />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 bg-slate-900 text-white text-sm px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Falar com especialista
          <div className="absolute top-full right-4 w-2 h-2 bg-slate-900 transform rotate-45"></div>
        </div>

        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
      </button>
    </div>
  );
}
