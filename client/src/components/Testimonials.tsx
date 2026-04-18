import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Carla M.",
      city: "São Paulo",
      rating: 5,
      text: "Usei e me surpreendi! Muito melhor que cotonete. Finalmente consegui limpar os ouvidos sem medo de machucar.",
      avatar: "👩‍🦰",
    },
    {
      name: "João Silva",
      city: "Rio de Janeiro",
      rating: 5,
      text: "Recomendo demais! Chegou rápido, bem embalado e as peças são de ótima qualidade. Já é meu segundo kit.",
      avatar: "👨‍💼",
    },
    {
      name: "Ana Costa",
      city: "Belo Horizonte",
      rating: 5,
      text: "Minha família toda usa agora. Muito prático e higiênico. Não volto mais para cotonete nunca!",
      avatar: "👩‍🦱",
    },
    {
      name: "Pedro Oliveira",
      city: "Curitiba",
      rating: 5,
      text: "Excelente custo-benefício. Um investimento que vale muito a pena. Durável e fácil de limpar.",
      avatar: "👨‍🦲",
    },
    {
      name: "Beatriz Santos",
      city: "Salvador",
      rating: 5,
      text: "Atendimento impecável! Tirei todas as dúvidas pelo WhatsApp. Produto chegou conforme descrito.",
      avatar: "👩",
    },
  ];

  return (
    <section
      className="py-16 md:py-24 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663373686979/XKyXEc4RhpMKXRno2mE2HC/testimonials-bg-VKiUVBc55d9eKD5h2Poh8a.webp')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/85"></div>

      <div className="container relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-title">O que nossos clientes dizem</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Mais de 1000 clientes satisfeitos em todo Brasil
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Texto */}
              <p className="text-sm text-foreground mb-4 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Autor */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <span className="text-3xl">{testimonial.avatar}</span>
                <div>
                  <p className="font-bold text-foreground text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof */}
        <div className="mt-16 pt-12 border-t border-border text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">
                1000+
              </p>
              <p className="text-muted-foreground mt-2">Clientes Felizes</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">
                4.9★
              </p>
              <p className="text-muted-foreground mt-2">Avaliação Média</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">
                98%
              </p>
              <p className="text-muted-foreground mt-2">Recomendariam</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">
                24h
              </p>
              <p className="text-muted-foreground mt-2">Atendimento</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
