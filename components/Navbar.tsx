
import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, Lock, LogOut } from 'lucide-react';

interface NavbarProps {
  isAdmin: boolean;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isAdmin, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['accueil', 'institution', 'cours', 'bibliotheque', 'offres', 'annuaire', 'administration'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 64; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Institution', href: '#institution' },
    { name: 'Cours', href: '#cours' },
    { name: 'Bibliothèque', href: '#bibliotheque' },
    { name: 'Offres', href: '#offres' },
    { name: 'Annuaire', href: '#annuaire' },
  ];

  return (
    <nav className="fixed w-full bg-white shadow-md z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-green-600 p-2 rounded-lg">
              <GraduationCap className="text-white" size={24} />
            </div>
            <span className="font-bold text-xl text-green-800 tracking-tight hidden sm:block">Agroéconomie ESA</span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-colors hover:text-green-600 ${
                  activeSection === link.href.substring(1) ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-600'
                }`}
              >
                {link.name}
              </a>
            ))}
            {isAdmin ? (
              <button 
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-100 transition-colors"
              >
                <LogOut size={16} />
                <span>Déconnexion</span>
              </button>
            ) : (
              <a 
                href="#administration"
                onClick={(e) => handleNavClick(e, '#administration')}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                <Lock size={16} />
                <span>Admin</span>
              </a>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-green-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md"
              >
                {link.name}
              </a>
            ))}
            
            {isAdmin ? (
              <button
                onClick={() => { onLogout(); setIsOpen(false); }}
                className="w-full text-left flex items-center space-x-3 px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-md"
              >
                <LogOut size={18} />
                <span>Déconnexion</span>
              </button>
            ) : (
              <a
                href="#administration"
                onClick={(e) => handleNavClick(e, '#administration')}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md"
              >
                Administration
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
