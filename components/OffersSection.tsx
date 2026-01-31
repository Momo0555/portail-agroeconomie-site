
import React, { useState, useMemo } from 'react';
import { Offer, OfferType } from '../types';
import { Briefcase, MapPin, Calendar, Clock, ExternalLink, Mail, Plus, Trash2, Timer, Building2, Sparkles, Search, FileDown } from 'lucide-react';
import AddOfferModal from './AddOfferModal';

interface OffersSectionProps {
  offers: Offer[];
  onAddOffer: (offer: Offer) => void;
  isAdmin: boolean;
  onDeleteOffer: (id: string) => void;
}

const OffersSection: React.FC<OffersSectionProps> = ({ offers, onAddOffer, isAdmin, onDeleteOffer }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'chrono' | 'deadline'>('chrono');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<OfferType | 'All'>('All');

  const handleDownload = (e: React.MouseEvent, url: string, filename: string) => {
    e.preventDefault();
    if (url === '#' || !url) {
      alert("Ceci est une démonstration. Le fichier n'est pas hébergé sur un serveur réel.");
      return;
    }
    
    // Création d'un lien temporaire pour contourner les restrictions d'iframe
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredAndSortedOffers = useMemo(() => {
    let result = [...offers];

    // Search filter
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(o => 
        o.title.toLowerCase().includes(lowerSearch) || 
        o.company.toLowerCase().includes(lowerSearch) || 
        (o.description && o.description.toLowerCase().includes(lowerSearch))
      );
    }

    // Type filter
    if (activeFilter !== 'All') {
      result = result.filter(o => o.type === activeFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'chrono') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
    });

    return result;
  }, [offers, sortBy, searchTerm, activeFilter]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getTimeRemaining = (deadline?: string) => {
    if (!deadline || deadline === '') return null;
    const diffTime = new Date(deadline).getTime() - new Date().getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { label: 'Expiré', color: 'bg-red-100 text-red-700' };
    if (diffDays <= 3) return { label: 'Urgent', color: 'bg-rose-100 text-rose-700 animate-pulse' };
    return { label: `${diffDays} jours`, color: 'bg-white/50 text-gray-700' };
  };

  const getTheme = (type: OfferType) => {
    switch (type) {
      case OfferType.STAGE: 
        return { bg: 'bg-blue-50', accent: 'bg-blue-600', text: 'text-blue-700', border: 'border-blue-100', light: 'bg-blue-100/50', shadow: 'shadow-blue-100' };
      case OfferType.CDI: 
        return { bg: 'bg-emerald-50', accent: 'bg-emerald-600', text: 'text-emerald-700', border: 'border-emerald-100', light: 'bg-emerald-100/50', shadow: 'shadow-emerald-100' };
      case OfferType.CDD: 
        return { bg: 'bg-amber-50', accent: 'bg-amber-500', text: 'text-amber-700', border: 'border-amber-100', light: 'bg-amber-100/50', shadow: 'shadow-amber-100' };
      case OfferType.ALTERNANCE: 
        return { bg: 'bg-indigo-50', accent: 'bg-indigo-600', text: 'text-indigo-700', border: 'border-indigo-100', light: 'bg-indigo-100/50', shadow: 'shadow-indigo-100' };
      default: 
        return { bg: 'bg-slate-50', accent: 'bg-slate-600', text: 'text-slate-700', border: 'border-slate-100', light: 'bg-slate-100/50', shadow: 'shadow-slate-100' };
    }
  };

  const getFilterStyle = (type: OfferType | 'All') => {
    if (activeFilter === type) {
      if (type === 'All') return 'bg-gray-900 text-white shadow-xl scale-105';
      const theme = getTheme(type as OfferType);
      return `${theme.accent} text-white shadow-xl scale-105`;
    }
    return 'bg-white text-gray-500 hover:bg-gray-50 border-gray-100';
  };

  return (
    <section id="offres" className="relative py-28 overflow-hidden bg-gray-50/30">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-green-100/30 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 bg-green-600 rounded-lg text-white"><Sparkles size={18} /></span>
              <span className="text-sm font-black uppercase tracking-[0.2em] text-green-700">Opportunités de Carrière</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-gray-900 leading-none">
              Explorez le <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Marché</span>
            </h2>
            <div className="mt-8 relative max-w-lg">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Chercher un poste, une entreprise..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-[1.5rem] shadow-xl shadow-gray-200/50 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all font-medium"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="flex bg-white shadow-xl shadow-gray-200/50 p-1.5 rounded-2xl border border-gray-100">
              <button onClick={() => setSortBy('chrono')} className={`flex items-center space-x-2 px-6 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${sortBy === 'chrono' ? 'bg-green-600 text-white shadow-lg' : 'text-gray-500'}`}><Clock size={16} /><span>Récent</span></button>
              <button onClick={() => setSortBy('deadline')} className={`flex items-center space-x-2 px-6 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${sortBy === 'deadline' ? 'bg-green-600 text-white shadow-lg' : 'text-gray-500'}`}><Timer size={16} /><span>Deadline</span></button>
            </div>
            <button onClick={() => setIsModalOpen(true)} className="flex items-center justify-center space-x-3 bg-gray-900 text-white px-8 py-4 rounded-2xl hover:bg-green-600 transition-all shadow-2xl shadow-gray-200 font-black text-xs uppercase tracking-widest"><Plus size={20} /><span>Publier</span></button>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          <button onClick={() => setActiveFilter('All')} className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${getFilterStyle('All')}`}>Tous</button>
          {Object.values(OfferType).map(type => (
            <button key={type} onClick={() => setActiveFilter(type)} className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${getFilterStyle(type)}`}>{type}</button>
          ))}
          <span className="ml-auto text-xs font-bold text-gray-400 uppercase tracking-widest">{filteredAndSortedOffers.length} résultat(s)</span>
        </div>

        {filteredAndSortedOffers.length === 0 ? (
          <div className="text-center py-32 bg-white/50 backdrop-blur-md rounded-[3.5rem] border border-gray-100 shadow-inner">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8"><Briefcase size={40} className="text-gray-200" /></div>
            <h3 className="text-3xl font-bold text-gray-800">Aucun résultat</h3>
            <p className="text-gray-500 mt-4 max-w-sm mx-auto text-lg">Essayez d'ajuster vos critères de recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredAndSortedOffers.map((offer) => {
              const theme = getTheme(offer.type);
              const remaining = getTimeRemaining(offer.deadline);
              
              return (
                <div key={offer.id} className={`group relative flex flex-col ${theme.bg} rounded-[3rem] border ${theme.border} p-1 transition-all duration-500 hover:shadow-2xl ${theme.shadow} hover:-translate-y-3`}>
                  <div className="bg-white rounded-[2.8rem] p-8 h-full flex flex-col">
                    {isAdmin && <button onClick={() => onDeleteOffer(offer.id)} className="absolute top-8 right-8 p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-full transition-all z-10"><Trash2 size={18} /></button>}

                    <div className="flex items-center justify-between mb-8">
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] ${theme.accent} text-white`}>{offer.type}</div>
                      <div className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest"><Calendar size={12} className="mr-1" />{formatDate(offer.createdAt)}</div>
                    </div>

                    <div className="flex items-center gap-5 mb-8">
                      <div className={`w-16 h-16 ${theme.light} rounded-3xl flex items-center justify-center ${theme.text} flex-shrink-0 transition-transform duration-500 group-hover:rotate-12`}><Building2 size={32} /></div>
                      <div className="overflow-hidden">
                        <h3 className="text-2xl font-black text-gray-900 leading-tight mb-1 line-clamp-2">{offer.title}</h3>
                        <p className={`text-sm font-black uppercase tracking-wider ${theme.text}`}>{offer.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mb-8">
                      {offer.location && (
                        <div className="flex items-center px-4 py-2 bg-gray-50 rounded-2xl text-xs font-bold text-gray-600 border border-gray-100">
                          <MapPin size={14} className="mr-2 text-gray-400" />
                          {offer.location}
                        </div>
                      )}
                      {remaining && (
                        <div className={`flex items-center px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider border border-white/50 shadow-sm ${remaining.color}`}>
                          <Timer size={14} className="mr-2" />
                          {remaining.label}
                        </div>
                      )}
                    </div>

                    {offer.description && (
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-4 mb-8 flex-grow font-medium italic">"{offer.description}"</p>
                    )}
                    {!offer.description && <div className="flex-grow"></div>}

                    <div className="pt-8 border-t border-gray-50 flex flex-wrap gap-3">
                      {offer.applyUrl && (
                        <a href={offer.applyUrl} target="_blank" rel="noopener noreferrer" className={`flex-1 min-w-[120px] inline-flex items-center justify-center space-x-2 ${theme.accent} text-white px-5 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all shadow-xl ${theme.shadow}`}>
                          <ExternalLink size={16} /><span>Postuler</span>
                        </a>
                      )}
                      {offer.fileUrl && (
                        <button 
                          onClick={(e) => handleDownload(e, offer.fileUrl!, `Offre_${offer.title.replace(/\s/g, '_')}.pdf`)}
                          className="flex-1 min-w-[120px] inline-flex items-center justify-center space-x-2 bg-gray-900 text-white px-5 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest hover:bg-green-600 transition-all shadow-xl shadow-gray-200"
                        >
                          <FileDown size={16} /><span>Fiche Poste</span>
                        </button>
                      )}
                      {offer.contactEmail && (
                        <a href={`mailto:${offer.contactEmail}`} className="p-4 bg-gray-50 text-gray-600 rounded-[1.5rem] hover:bg-gray-100 transition-all" title="Email"><Mail size={20} /></a>
                      )}
                    </div>
                    
                    {offer.postedBy && (
                      <div className="mt-6 text-center">
                         <span className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.2em]">Partagé par <span className="text-gray-500">{offer.postedBy}</span></span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <AddOfferModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={onAddOffer} />
    </section>
  );
};

export default OffersSection;
