import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { COMPANY_NAME, CNPJ, buildWhatsAppUrl } from "@/lib/constants";
import logo from "@/assets/logo-total-pos.jpg";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-narrow mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt={COMPANY_NAME} className="h-9 w-9 rounded-lg object-cover" />
              <div>
                <span className="font-display font-bold text-lg block leading-tight">{COMPANY_NAME}</span>
                <span className="text-[10px] text-primary-foreground/60 leading-tight">Proteção Completa Pós-Cirurgia</span>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Proteção financeira para cirurgias eletivas. Segurança e tranquilidade para o seu procedimento.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/quem-somos" className="hover:text-accent transition-colors">Quem Somos</Link></li>
              <li><Link to="/como-funciona" className="hover:text-accent transition-colors">Como Funciona</Link></li>
              <li><Link to="/especialidades" className="hover:text-accent transition-colors">Especialidades</Link></li>
              <li><Link to="/simulacao" className="hover:text-accent transition-colors">Simulação</Link></li>
              <li><Link to="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li>
                <a
                  href={buildWhatsAppUrl("Olá, gostaria de mais informações.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-accent" />
                  Falar no WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <span>(85) 99285-5741</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <span>contato@totalpos.com.br</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                <span>Fortaleza, CE</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/politica-privacidade" className="hover:text-accent transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/termos-uso" className="hover:text-accent transition-colors">Termos de Uso</Link></li>
            </ul>
            <div className="mt-4 text-xs text-primary-foreground/50">
              <p>CNPJ: {CNPJ}</p>
              <p className="mt-1">Atendimento 24h</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. Todos os direitos reservados.</p>
          <p className="mt-1">🔒 Seus dados estão protegidos conforme a LGPD.</p>
        </div>
      </div>
    </footer>
  );
}
