
import { BookOpen, Users, Database, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import React, { useState, useEffect, useCallback } from 'react';

const HERO_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1594913785162-e6785e783688?auto=format&fit=crop&q=80&w=1600",
    title: "Analyse de Données",
    desc: "L'expertise économique au service de la performance agricole."
  },
  {
    url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1600",
    title: "Économie Rurale",
    desc: "Comprendre et optimiser les marchés des matières premières."
  },
  {
    url: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=1600",
    title: "Agro-Technologie",
    desc: "L'innovation technologique pour une agriculture durable."
  },
  {
    url: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1600",
    title: "Développement Durable",
    desc: "Gérer les ressources naturelles pour le futur de la Côte d'Ivoire."
  }
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative w-full h-screen min-h-[700px] flex flex-col overflow-hidden bg-black">
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((image, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/30 lg:bg-gradient-to-r lg:from-black/95 lg:via-black/30 lg:to-transparent z-10" />
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover transform scale-100 transition-transform duration-700"
            />
          </div>
        ))}
      </div>

      {/* Manual Controls */}
      <div className="absolute inset-y-0 right-4 lg:right-10 flex flex-col justify-center space-y-4 z-30">
        <button 
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-green-600 border border-white/20 transition-all shadow-lg"
          aria-label="Précédent"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-green-600 border border-white/20 transition-all shadow-lg"
          aria-label="Suivant"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="max-w-3xl text-left">
          {/* Badge 57ème Promotion - Style initial raffiné */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-yellow-500/10 backdrop-blur-md text-yellow-500 rounded-xl text-xs font-black uppercase tracking-widest mb-8 border border-yellow-500/20 shadow-xl shadow-yellow-500/5 animate-in slide-in-from-left duration-700">
            <Award size={16} />
            <span>Réalisé par la 57<sup>ème</sup> Promotion</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-2xl">
            Portail <span className="text-green-500">Digital</span><br />
            Agroéconomie <span className="text-green-400 underline decoration-green-500/50">ESA</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-medium max-w-2xl drop-shadow-md">
            L'excellence de l'École Supérieure d'Agronomie de l'INP-HB à portée de clic. 
            Maîtrisez les enjeux économiques du monde agricole de demain.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a
              href="#cours"
              onClick={(e) => handleScrollTo(e, 'cours')}
              className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-500 transition-all shadow-2xl shadow-green-900/40 transform hover:-translate-y-1"
            >
              Explorer les cours
            </a>
            <a
              href="#annuaire"
              onClick={(e) => handleScrollTo(e, 'annuaire')}
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-xl font-bold hover:bg-white/20 transition-all transform hover:-translate-y-1"
            >
              Voir l'annuaire
            </a>
          </div>

          {/* Quick Stats Overlay */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-10 border-t border-white/10">
            <div>
              <p className="text-3xl font-black text-green-500">22+</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Modules</p>
            </div>
            <div>
              <p className="text-3xl font-black text-green-500">500+</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Diplômés</p>
            </div>
            <div className="hidden sm:block">
              <p className="text-3xl font-black text-green-500">100%</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Digitalisé</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1.5 bg-white/10 w-full z-40">
        <div 
          className="h-full bg-green-600 transition-all duration-[6000ms] ease-linear shadow-[0_0_10px_rgba(22,163,74,0.5)]"
          style={{ width: `${((currentIndex + 1) / HERO_IMAGES.length) * 100}%` }}
        />
      </div>

      {/* Floating Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
        {HERO_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 ${
              idx === currentIndex 
                ? 'w-12 h-1.5 bg-green-500' 
                : 'w-2 h-1.5 bg-white/30 hover:bg-white/50'
            } rounded-full`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
