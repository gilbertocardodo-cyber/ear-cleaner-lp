import { Clock, Zap, Gift } from "lucide-react";
import { MessageCircle } from "lucide-react";

export default function Offer() {
  const whatsappNumber = "5511999999999"; // Alterar para seu número real
  const whatsappMessage = "Quero aproveitar a promoção do kit de limpeza de ouvido!";

  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-green-50 to-cyan-50">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Alerta de Promoção */}
          <div className="bg-red-100 border-l-4 border-red-500 p-4 mb-12 rounded">
            <div className="flex items-center gap-2 text-red-700 font-bold">
              <Clock size={20} />
              <span>Promoção por tempo limitado! Válida por 48 horas</span>
            </div>
          </div>

          {/* Card Principal */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border-2 border-primary">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Oferta Especial Hoje
              </h2>
              <p className="text-lg text-muted-foreground">
                Aproveite nosso desconto exclusivo
              </p>
            </div>

            {/* Preço */}
            <div className="text-center mb-10">
              <div className="inline-block">
                <p className="text-muted-foreground line-through text-lg mb-2">
                  De R$ 79,90
                </p>
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
                  R$ 39,90
                </div>
                <p className="text-green-600 font-bold text-lg">
                  50% de desconto! 🎉
                </p>
              </div>
            </div>

            {/* Benefícios da Oferta */}
            <div className="space-y-4 mb-10 bg-green-50 p-6 rounded-lg">
              <div className="flex items-start gap-3">
                <Zap className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="font-bold text-foreground">Kit Completo</p>
                  <p className="text-sm text-muted-foreground">
                    12 peças em silicone + estojo de armazenamento
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Gift className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="font-bold text-foreground">Frete Grátis</p>
                  <p className="text-sm text-muted-foreground">
                    Entrega rápida em todo Brasil
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="font-bold text-foreground">Garantia de 7 dias</p>
                  <p className="text-sm text-muted-foreground">
                    Ou seu dinheiro de volta, sem perguntas
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleWhatsApp}
                className="btn-primary flex-1 flex items-center justify-center gap-2 text-lg"
              >
                <MessageCircle size={24} />
                Quero o Desconto!
              </button>
              <button className="btn-secondary flex-1 text-lg">
                Comprar Agora
              </button>
            </div>

            {/* Garantia */}
            <div className="text-center pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">
                Compra 100% segura e protegida
              </p>
              <div className="flex justify-center items-center gap-4 flex-wrap">
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                  ✓ Pagamento Seguro
                </span>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                  ✓ Garantia 7 dias
                </span>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                  ✓ Atendimento 24h
                </span>
              </div>
            </div>
          </div>

          {/* Countdown Timer Mockup */}
          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground mb-3">
              Essa promoção expira em:
            </p>
            <div className="flex justify-center gap-2 md:gap-4">
              <div className="bg-red-100 rounded-lg p-3 md:p-4 min-w-16">
                <p className="text-2xl md:text-3xl font-bold text-red-600">
                  01
                </p>
                <p className="text-xs text-red-600 font-semibold">Dia</p>
              </div>
              <div className="bg-red-100 rounded-lg p-3 md:p-4 min-w-16">
                <p className="text-2xl md:text-3xl font-bold text-red-600">
                  23
                </p>
                <p className="text-xs text-red-600 font-semibold">Horas</p>
              </div>
              <div className="bg-red-100 rounded-lg p-3 md:p-4 min-w-16">
                <p className="text-2xl md:text-3xl font-bold text-red-600">
                  47
                </p>
                <p className="text-xs text-red-600 font-semibold">Minutos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
