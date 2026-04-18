import { Shield, Leaf, Zap, Heart, Droplets, Award } from "lucide-react";

export default function Benefits() {
  const benefits = [
    {
      icon: Shield,
      title: "Seguro e Eficaz",
      description: "Não machuca o tímpano. Design ergonômico remove cera com segurança.",
    },
    {
      icon: Leaf,
      title: "100% Reutilizável",
      description: "Reduz plástico. Um kit substitui centenas de cotonetes.",
    },
    {
      icon: Zap,
      title: "Fácil de Usar",
      description: "Intuitivo e prático. Use diariamente sem preocupações.",
    },
    {
      icon: Heart,
      title: "Saúde Auditiva",
      description: "Higiene completa. Recomendado por especialistas.",
    },
    {
      icon: Droplets,
      title: "Fácil de Limpar",
      description: "Silicone higiênico. Lava com água e sabão.",
    },
    {
      icon: Award,
      title: "Qualidade Premium",
      description: "Silicone médico. Durável e de longa vida útil.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-title">Por que escolher nosso kit?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Desenvolvido com tecnologia moderna para sua saúde e conforto
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="benefit-card hover:border-primary transition-all duration-300 group"
              >
                <div className="mb-4 inline-block p-3 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
