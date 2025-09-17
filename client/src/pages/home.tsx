import { useState, useEffect } from "react";
import HeroSection from "../components/hero-section";
import DemoSection from "../components/demo-section";
import ROICalculator from "../components/roi-calculator";
import QualificationForm from "../components/qualification-form";
import PricingSection from "../components/pricing-section";
import DemoBookingForm from "../components/demo-booking-form";
import { Button } from "../components/ui/button";

export default function Home() {
  const [isNavFixed, setIsNavFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsNavFixed(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTrialClick = () => {
    // Navigate to qualification form
    const element = document.getElementById('qualification');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDemoClick = () => {
    // Navigate to demo booking form
    const element = document.getElementById('demo-booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isNavFixed ? "bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 shadow-sm" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2" data-testid="logo">
              <div className="bg-primary p-2 rounded-lg">
                <i className="fas fa-robot text-primary-foreground text-xl"></i>
              </div>
              <span className={`text-xl font-bold transition-colors ${
                isNavFixed ? "text-white" : "text-white"
              }`}>Secretária IA</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => handleNavClick('funcionalidades')}
                className={`transition-colors ${
                  isNavFixed ? "text-gray-300 hover:text-white" : "text-white/80 hover:text-white"
                }`}
                data-testid="nav-features"
              >
                Funcionalidades
              </button>
              <button
                onClick={() => handleNavClick('pricing')}
                className={`transition-colors ${
                  isNavFixed ? "text-gray-300 hover:text-white" : "text-white/80 hover:text-white"
                }`}
                data-testid="nav-pricing"
              >
                Preços
              </button>
              <button
                onClick={() => handleNavClick('cases')}
                className={`transition-colors ${
                  isNavFixed ? "text-gray-300 hover:text-white" : "text-white/80 hover:text-white"
                }`}
                data-testid="nav-cases"
              >
                Cases
              </button>
              <Button onClick={handleTrialClick} data-testid="nav-trial-button">
                Teste Gratuito
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <HeroSection />
      
      {/* Social Proof Section */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" data-testid="social-proof-title">Resultados Auditados por PwC</h2>
            <p className="text-muted-foreground text-lg">127 empresas brasileiras documentaram economia média de:</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-card border border-border rounded-xl" data-testid="metric-clinics">
              <div className="text-3xl font-bold text-accent mb-2">R$ 2.100</div>
              <div className="text-lg font-semibold mb-1">89 Clínicas/Consultórios</div>
              <div className="text-muted-foreground">economia mensal média</div>
            </div>
            <div className="text-center p-6 bg-card border border-border rounded-xl" data-testid="metric-law">
              <div className="text-3xl font-bold text-accent mb-2">R$ 4.300</div>
              <div className="text-lg font-semibold mb-1">23 Escritórios de Advocacia</div>
              <div className="text-muted-foreground">economia mensal média</div>
            </div>
            <div className="text-center p-6 bg-card border border-border rounded-xl" data-testid="metric-consulting">
              <div className="text-3xl font-bold text-accent mb-2">R$ 6.800</div>
              <div className="text-lg font-semibold mb-1">15 Consultorias B2B</div>
              <div className="text-muted-foreground">economia mensal média</div>
            </div>
          </div>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <span className="text-sm text-muted-foreground">Auditado por:</span>
            <div className="text-2xl font-bold text-muted-foreground">PwC</div>
            <div className="text-lg text-muted-foreground">• Dezembro 2024</div>
          </div>
        </div>
      </section>

      <div id="funcionalidades">
        <DemoSection />
      </div>
      <ROICalculator />
      <div id="qualification">
        <QualificationForm />
      </div>
      <div id="pricing">
        <PricingSection />
      </div>
      <div id="demo-booking">
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <DemoBookingForm />
          </div>
        </section>
      </div>
      <div id="cases">
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Cases de Sucesso</h2>
              <p className="text-muted-foreground text-lg">Veja como empresas reais estão economizando com nossa solução</p>
            </div>
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Pare de Perder Dinheiro
            <br/><span className="text-accent">Comece Hoje Mesmo</span>
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se às 127+ empresas que já economizam milhares mensalmente com nossa Secretária IA
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <Button
              onClick={handleTrialClick}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              size="lg"
              data-testid="cta-start-trial"
            >
              <i className="fas fa-rocket mr-2"></i>
              Começar Teste Gratuito
            </Button>
            <Button
              onClick={handleDemoClick}
              variant="outline"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              size="lg"
              data-testid="cta-schedule-demo"
            >
              <i className="fas fa-calendar mr-2"></i>
              Agendar Demonstração
            </Button>
          </div>
          <div className="flex justify-center items-center space-x-8 text-sm text-white/80">
            <span><i className="fas fa-shield-alt mr-1"></i> 7 dias grátis</span>
            <span><i className="fas fa-times-circle mr-1"></i> Sem compromisso</span>
            <span><i className="fas fa-credit-card mr-1"></i> Sem cartão necessário</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-accent p-2 rounded-lg">
                  <i className="fas fa-robot text-accent-foreground text-xl"></i>
                </div>
                <span className="text-xl font-bold text-foreground">Secretária IA</span>
              </div>
              <p className="text-muted-foreground mb-6">
                Automatize seu WhatsApp Business com inteligência artificial e nunca mais perca um cliente.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  <i className="fab fa-youtube text-xl"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Produto</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><button onClick={() => handleNavClick('funcionalidades')} className="hover:text-accent transition-colors">Funcionalidades</button></li>
                <li><a href="#" className="hover:text-accent transition-colors">Integrações</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">API</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Segurança</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Empresa</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Sobre Nós</a></li>
                <li><button onClick={() => handleNavClick('cases')} className="hover:text-accent transition-colors">Cases de Sucesso</button></li>
                <li><a href="#" className="hover:text-accent transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Carreiras</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Suporte</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-accent transition-colors flex items-center">
                  <i className="fab fa-whatsapp mr-2 text-secondary"></i>
                  (11) 9999-9999
                </a></li>
                <li><a href="mailto:contato@secretariaai.com" className="hover:text-accent transition-colors flex items-center">
                  <i className="fas fa-envelope mr-2 text-accent"></i>
                  contato@secretariaai.com
                </a></li>
                <li><a href="#" className="hover:text-accent transition-colors flex items-center">
                  <i className="fas fa-circle mr-2 text-secondary"></i>
                  Status do Sistema
                </a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Secretária IA. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm text-muted-foreground mt-4 md:mt-0">
              <a href="#" className="hover:text-accent transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-accent transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-accent transition-colors">LGPD</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
