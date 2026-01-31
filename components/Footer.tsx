
import { GraduationCap, Mail, Phone, MapPin, Globe, Linkedin, Twitter, Facebook, Heart } from 'lucide-react';
import React from 'react';

const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 64; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <GraduationCap className="text-white" size={28} />
              </div>
              <div className="text-left">
                <span className="block font-bold text-xl leading-tight">Agroéconomie ESA</span>
                <span className="block text-xs text-gray-400 uppercase tracking-widest font-bold">INP-HB Yamoussoukro</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              La plateforme de référence pour les ressources académiques et le réseau professionnel des ingénieurs agroéconomistes de l'INP-HB.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors text-gray-400 hover:text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors text-gray-400 hover:text-white">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors text-gray-400 hover:text-white">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative inline-block">
              Navigation
              <span className="absolute bottom-[-8px] left-0 w-8 h-1 bg-green-600 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#accueil" onClick={(e) => handleNavClick(e, '#accueil')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Accueil</a></li>
              <li><a href="#institution" onClick={(e) => handleNavClick(e, '#institution')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Notre Institution</a></li>
              <li><a href="#cours" onClick={(e) => handleNavClick(e, '#cours')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Cours & Supports</a></li>
              <li><a href="#bibliotheque" onClick={(e) => handleNavClick(e, '#bibliotheque')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Bibliothèque numérique</a></li>
              <li><a href="#annuaire" onClick={(e) => handleNavClick(e, '#annuaire')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Annuaire des promos</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative inline-block">
              Ressources
              <span className="absolute bottom-[-8px] left-0 w-8 h-1 bg-green-600 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Guide de l'étudiant</a></li>
              <li><a href="#offres" onClick={(e) => handleNavClick(e, '#offres')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Offres de stages</a></li>
              <li><a href="#bibliotheque" onClick={(e) => handleNavClick(e, '#bibliotheque')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Modèles de mémoires</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Blog Agro-Business</a></li>
              <li><a href="#administration" onClick={(e) => handleNavClick(e, '#administration')} className="hover:text-green-500 transition-colors flex items-center gap-2"><span>&rsaquo;</span> Espace Administration</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative inline-block">
              Nous Contacter
              <span className="absolute bottom-[-8px] left-0 w-8 h-1 bg-green-600 rounded-full"></span>
            </h4>
            <ul className="space-y-5 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-green-500 flex-shrink-0" />
                <span>INP-HB Yamoussoukro, Côte d'Ivoire<br/>B.P. 1093 Yamoussoukro</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-green-500 flex-shrink-0" />
                <span>+225 XX XX XX XX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-green-500 flex-shrink-0" />
                <span>contact.agro@inphb.ci</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe size={18} className="text-green-500 flex-shrink-0" />
                <span>www.inphb.ci</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Promotion Credit Row */}
        <div className="py-8 border-t border-gray-800 flex flex-col items-center justify-center text-center space-y-4">
          <div className="flex items-center space-x-2 text-green-500 font-bold text-sm bg-green-500/5 px-6 py-2 rounded-full border border-green-500/10 shadow-xl shadow-green-500/5">
            <Heart size={16} className="fill-current animate-pulse" />
            <span>Developed by the 57<sup>th</sup> Promotion of Agroeconomist Engineers</span>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} Filière Agroéconomie - ESA - INP-HB. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-xs text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
