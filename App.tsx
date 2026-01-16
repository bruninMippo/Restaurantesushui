
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import ReservationForm from './components/ReservationForm';
import GeminiAssistant from './components/GeminiAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'menu', 'reservation', 'about'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-black">
      <Navbar activeSection={activeSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="menu" className="py-24 bg-luxury-dark">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-serif text-center mb-4 gold-gradient">
              Nossa Arte Culinária
            </h2>
            <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
              Cada peça é uma obra prima, preparada com os ingredientes mais frescos e a precisão milenar japonesa.
            </p>
            <Menu />
          </div>
        </section>

        <section id="about" className="py-24 bg-luxury-black relative overflow-hidden">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1583623025817-d180a2221d0a?q=80&w=800" 
                  alt="Chef Preparando Sushi" 
                  className="rounded-lg shadow-2xl border-2 border-gold/30"
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-luxury-red/50 rounded-lg -z-10"></div>
              </div>
            </div>
            <div className="md:w-1/2 space-y-6">
              <span className="text-luxury-red font-bold tracking-widest uppercase text-sm">A Tradição</span>
              <h2 className="text-4xl font-serif text-gold">Aroiêe: Onde o Ouro encontra o Mar</h2>
              <p className="text-gray-300 leading-relaxed">
                Fundado com o propósito de elevar o conceito de gastronomia japonesa no Brasil, o Aroiêe Sushi combina técnicas tradicionais de Edo-mae com a sofisticação da alta gastronomia moderna.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Nossa paleta de cores — preto profundo, ouro radiante e vermelho vibrante — reflete nossa filosofia: intensidade, luxo e paixão em cada detalhe.
              </p>
              <div className="pt-4">
                <button className="px-8 py-3 bg-transparent border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 font-bold">
                  CONHEÇA NOSSA HISTÓRIA
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="reservation" className="py-24 bg-luxury-dark border-y border-gold/10">
          <ReservationForm />
        </section>
      </main>

      <Footer />
      <GeminiAssistant />
    </div>
  );
};

export default App;
