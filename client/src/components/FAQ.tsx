import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "É realmente seguro? Não machuca o tímpano?",
      answer:
        "Sim! O design foi desenvolvido especificamente para ser seguro. As peças têm um comprimento limitado que evita penetração profunda no canal auditivo. Diferente do cotonete, não empurra a cera para dentro. Recomendado por otorrinolaringologistas.",
    },
    {
      question: "Quanto tempo dura o kit?",
      answer:
        "O kit dura anos! O silicone é resistente e durável. Cada peça pode ser usada centenas de vezes. Você economiza muito em relação aos cotonetes descartáveis.",
    },
    {
      question: "Como limpar as peças?",
      answer:
        "Muito simples! Lava com água morna e sabão neutro após cada uso. Deixe secar naturalmente. O silicone não absorve água, então seca rapidinho. Pode também usar álcool 70% para desinfectar.",
    },
    {
      question: "Vem com estojo?",
      answer:
        "Sim! O kit completo vem com um estojo de armazenamento elegante e higiênico. Perfeito para guardar no banheiro ou levar na bolsa.",
    },
    {
      question: "Qual é a garantia?",
      answer:
        "Oferecemos garantia de 7 dias. Se não ficar satisfeito, devolvemos seu dinheiro 100%. Sem perguntas, sem complicações. Sua satisfação é nossa prioridade.",
    },
    {
      question: "Qual é o prazo de entrega?",
      answer:
        "Entregamos em todo Brasil em 3 a 7 dias úteis com frete grátis. Você receberá um código de rastreamento para acompanhar seu pedido.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="section-title">Perguntas Frequentes</h2>
          <p className="section-subtitle">
            Tire suas dúvidas sobre o kit de limpeza de ouvido
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full p-6 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <span className="text-left font-bold text-foreground text-lg">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`text-primary transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  size={24}
                />
              </button>

              {openIndex === index && (
                <div className="p-6 bg-white border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Final */}
        <div className="mt-16 p-8 bg-gradient-to-r from-green-50 to-cyan-50 rounded-lg text-center border border-primary/20">
          <p className="text-foreground mb-4">
            Ainda tem dúvidas? Nosso time está pronto para ajudar!
          </p>
          <button className="btn-primary">
            Falar com Especialista no WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
