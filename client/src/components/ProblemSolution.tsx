export default function ProblemSolution() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-title">Cotonete vs Kit de Silicone</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Entenda por que especialistas recomendam abandonar o cotonete
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Imagem Comparativa */}
          <div className="fade-in order-2 lg:order-1">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663373686979/XKyXEc4RhpMKXRno2mE2HC/before-after-mZZmZyYCY2QNrJFXuGwdo8.webp"
              alt="Comparativo: Antes com cotonete, Depois com kit de silicone"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </div>

          {/* Conteúdo */}
          <div className="order-1 lg:order-2">
            {/* Problema */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">❌</span>
                <h3 className="text-2xl font-bold text-red-600">Riscos do Cotonete</h3>
              </div>
              <ul className="space-y-3 ml-10">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Empurra a cera para dentro</strong> - Aumenta o risco de tampão
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Machuca o canal auditivo</strong> - Pode causar inflamação e dor
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Risco de perfuração do tímpano</strong> - Lesão grave e irreversível
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Não limpa corretamente</strong> - Deixa resíduos no ouvido
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Gasto contínuo</strong> - Compra frequente de cotonetes
                  </span>
                </li>
              </ul>
            </div>

            {/* Solução */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">✅</span>
                <h3 className="text-2xl font-bold text-green-600">Nossa Solução</h3>
              </div>
              <ul className="space-y-3 ml-10">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Design seguro</strong> - Não penetra profundamente no canal
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Silicone macio</strong> - Não machuca nem irrita
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Remove cera com eficiência</strong> - Tecnologia comprovada
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Reutilizável por anos</strong> - Economia garantida
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Recomendado por otorrinolaringologistas</strong> - Confiança profissional
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
