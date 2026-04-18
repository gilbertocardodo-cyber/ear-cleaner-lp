import { MessageCircle, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const whatsappNumber = "5511999999999"; // Alterar para seu número real

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}`, "_blank");
  };

  return (
    <footer className="bg-slate-900 text-slate-100 py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Sobre */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">
              Kit Limpeza Ouvido
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Soluções inovadoras para higiene auditiva segura e eficaz. Recomendado por especialistas.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-bold text-white mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition">
                  Sobre o Produto
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-bold text-white mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MessageCircle size={16} className="text-primary" />
                <button
                  onClick={handleWhatsApp}
                  className="text-slate-400 hover:text-white transition"
                >
                  WhatsApp 24h
                </button>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                <a
                  href="mailto:contato@kitlimpezaouvido.com.br"
                  className="text-slate-400 hover:text-white transition"
                >
                  Email
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary" />
                <span className="text-slate-400">(11) 99999-9999</span>
              </li>
            </ul>
          </div>

          {/* Confiança */}
          <div>
            <h4 className="font-bold text-white mb-4">Segurança</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span> Pagamento Seguro
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span> Garantia 7 dias
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span> Privacidade Protegida
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span> Suporte 24h
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8 mb-8">
          {/* Certificações */}
          <div className="mb-8">
            <p className="text-slate-400 text-sm mb-4">Certificações e Parcerias:</p>
            <div className="flex flex-wrap gap-4">
              <span className="inline-block bg-slate-800 px-4 py-2 rounded text-xs text-slate-300">
                ✓ Silicone Médico Certificado
              </span>
              <span className="inline-block bg-slate-800 px-4 py-2 rounded text-xs text-slate-300">
                ✓ Testado Dermatologicamente
              </span>
              <span className="inline-block bg-slate-800 px-4 py-2 rounded text-xs text-slate-300">
                ✓ Eco-Friendly
              </span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © 2026 Kit Limpeza de Ouvido. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-400 hover:text-white transition">
              Política de Privacidade
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition">
              Termos de Uso
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition">
              Trocas e Devoluções
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
