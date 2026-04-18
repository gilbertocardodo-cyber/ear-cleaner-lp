import { MessageCircle } from "lucide-react";

export default function Hero() {
  const whatsappNumber = "5511999999999"; // Alterar para seu número real
  const whatsappMessage = "Olá! Gostaria de saber mais sobre o kit de limpeza de ouvido em silicone.";

  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <section className="hero-section pt-12 md:pt-20 pb-16 md:pb-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Conteúdo */}
          <div className="slide-in-up">
            <div className="mb-6">
              <span className="inline-block bg-green-100 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ✓ Seguro e Aprovado
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight" style={{ fontFamily: "Poppins" }}>
              Pare de machucar seus ouvidos
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Conheça a forma <strong>segura e eficaz</strong> de limpeza em casa. Kit reutilizável que substitui cotonetes e remove o excesso de cera com segurança.
            </p>

            {/* Benefícios Rápidos */}
            <div className="space-y-3 mb-10">
              <div className="flex items-start gap-3">
                <span className="text-primary text-xl mt-1">✓</span>
                <span className="text-foreground font-medium">Seguro - não machuca o tímpano</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary text-xl mt-1">✓</span>
                <span className="text-foreground font-medium">Reutilizável - economiza dinheiro</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary text-xl mt-1">✓</span>
                <span className="text-foreground font-medium">Ecológico - reduz plástico</span>
              </div>
            </div>

            {/* CTA Principal */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleWhatsApp}
                className="btn-primary flex items-center justify-center gap-2 text-lg"
              >
                <MessageCircle size={24} />
                Falar no WhatsApp
              </button>
              <button className="btn-secondary flex items-center justify-center gap-2 text-lg">
                Comprar com Desconto
              </button>
            </div>

            {/* Trust Signals */}
            <div className="mt-10 pt-8 border-t border-border flex items-center gap-6 text-sm text-muted-foreground">
              <div>
                <span className="font-bold text-foreground">1000+</span> clientes satisfeitos
              </div>
              <div>
                <span className="font-bold text-foreground">4.9★</span> avaliação média
              </div>
              <div>
                <span className="font-bold text-foreground">7 dias</span> garantia
              </div>
            </div>
          </div>

          {/* Imagem do Produto */}
          <div className="fade-in">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663373686979/XKyXEc4RhpMKXRno2mE2HC/hero-product-9rgc6o7ujF3zcdqP9NqRJf.webp"
              alt="Kit de limpeza de ouvido com 12 peças em silicone"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
