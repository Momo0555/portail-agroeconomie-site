
import React, { useState, useRef } from 'react';
import { X, Briefcase, Calendar, MapPin, Mail, Globe, User, Plus, Sparkles, Building2, Upload, FileText, Loader2, CheckCircle } from 'lucide-react';
import { Offer, OfferType } from '../types';
import { uploadFile } from '../supabaseClient';

interface AddOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (offer: Offer) => void;
}

const AddOfferModal: React.FC<AddOfferModalProps> = ({ isOpen, onClose, onAdd }) => {
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    type: OfferType.STAGE,
    location: '',
    description: '',
    deadline: '',
    contactEmail: '',
    applyUrl: '',
    postedBy: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);

      // 1. Upload du fichier si présent
      let finalFileUrl = undefined;
      if (selectedFile) {
        finalFileUrl = await uploadFile(selectedFile, 'offers');
      }

      // 2. Envoi des données
      onAdd({
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        fileUrl: finalFileUrl,
        createdAt: new Date().toISOString()
      });
      
      setFormData({
        title: '', company: '', type: OfferType.STAGE, location: '',
        description: '', deadline: '', contactEmail: '', applyUrl: '', postedBy: ''
      });
      setSelectedFile(null);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la publication de l'offre.");
    } finally {
      setLoading(false);
    }
  };

  const triggerDatePicker = () => {
    if (loading) return;
    if (dateInputRef.current) {
      try {
        (dateInputRef.current as any).showPicker();
      } catch (err) {
        dateInputRef.current.focus();
        dateInputRef.current.click();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-md animate-in fade-in duration-300" onClick={(e) => !loading && e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-[3rem] max-w-3xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in duration-500 border border-white/20">
        
        <div className="relative h-32 bg-gradient-to-r from-green-600 to-emerald-500 p-8 flex items-center justify-between overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-3xl font-black text-white leading-none">Nouvelle Opportunité</h3>
            <p className="text-green-100 mt-2 font-medium flex items-center gap-2">
              <Sparkles size={16} /> Contribuez au succès du réseau
            </p>
          </div>
          <button onClick={onClose} disabled={loading} className="relative z-10 p-3 text-white/80 hover:text-white hover:bg-white/10 rounded-2xl transition-all">
            <X size={28} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="group">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Intitulé du poste *</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input required disabled={loading} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 disabled:opacity-50" placeholder="Ex: Chef de Projet Agri" />
                </div>
              </div>
              <div className="group">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Entreprise *</label>
                <div className="relative">
                   <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                   <input required disabled={loading} value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 disabled:opacity-50" placeholder="Nom de la structure" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Type de contrat *</label>
                <select disabled={loading} value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as OfferType})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 appearance-none cursor-pointer disabled:opacity-50">
                  {Object.values(OfferType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><MapPin size={12}/> Localisation (Optionnel)</label>
                <input disabled={loading} value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 disabled:opacity-50" placeholder="Yamoussoukro, Distanciel..." />
              </div>
              <div className={`group ${loading ? 'cursor-not-allowed' : 'cursor-pointer'}`} onClick={triggerDatePicker}>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><Calendar size={12}/> Date de clôture (Optionnel)</label>
                <div className="relative">
                  <input 
                    ref={dateInputRef}
                    type="date" 
                    disabled={loading}
                    value={formData.deadline} 
                    onChange={e => setFormData({...formData, deadline: e.target.value})} 
                    onClick={(e) => e.stopPropagation()}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 cursor-pointer disabled:opacity-50" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><User size={12}/> Votre Nom (Optionnel)</label>
                <input disabled={loading} value={formData.postedBy} onChange={e => setFormData({...formData, postedBy: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 disabled:opacity-50" placeholder="Ex: Promo 2022" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Fiche de poste (JD) - PDF / Image (Optionnel)</label>
            <label className={`flex items-center justify-center w-full p-6 border-2 border-dashed rounded-[1.5rem] transition-all ${loading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${selectedFile ? 'bg-green-50 border-green-500 text-green-700' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`}>
              <div className="flex flex-col items-center">
                {selectedFile ? <CheckCircle size={32} /> : <Upload size={32} className="text-gray-400" />}
                <span className="mt-2 text-sm font-bold">{selectedFile ? selectedFile.name : 'Cliquez pour joindre un document'}</span>
              </div>
              <input type="file" disabled={loading} className="hidden" onChange={e => setSelectedFile(e.target.files?.[0] || null)} />
            </label>
          </div>

          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Description des missions (Optionnel)</label>
            <textarea disabled={loading} rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 resize-none transition-all font-medium text-gray-700 leading-relaxed disabled:opacity-50" placeholder="Détaillez l'offre ici..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><Mail size={12}/> Email de réponse (Optionnel)</label>
              <input type="email" disabled={loading} value={formData.contactEmail} onChange={e => setFormData({...formData, contactEmail: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 disabled:opacity-50" placeholder="rh@entreprise.com" />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><Globe size={12}/> Lien externe (Optionnel)</label>
              <input type="url" disabled={loading} value={formData.applyUrl} onChange={e => setFormData({...formData, applyUrl: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-green-500/10 focus:bg-white focus:border-green-500 transition-all font-bold text-gray-900 disabled:opacity-50" placeholder="https://..." />
            </div>
          </div>

          <div className="pt-6 flex gap-6">
            <button type="button" disabled={loading} onClick={onClose} className="flex-1 py-5 bg-gray-100 text-gray-700 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-gray-200 transition-all disabled:opacity-50">
              Annuler
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="flex-[2] py-5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:shadow-2xl hover:shadow-green-500/20 transition-all flex items-center justify-center space-x-3 group disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} className="group-hover:rotate-90 transition-transform" />}
              <span>{loading ? 'Publication...' : 'Publier'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOfferModal;
