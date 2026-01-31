
import React, { useState } from 'react';
import { X, User, MessageCircle, Loader2, Camera } from 'lucide-react';
import { Student } from '../types';
import { uploadFile } from '../supabaseClient';

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  promotions: string[];
  onAdd: (student: Student) => void;
}

const AddStudentModal: React.FC<AddStudentModalProps> = ({ isOpen, onClose, promotions, onAdd }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    promotion: promotions[0] || new Date().getFullYear().toString(),
    email: '',
    phone: '',
    whatsapp: '',
    jobTitle: '',
    company: '',
    isPresident: false
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);

      // 1. Upload de la photo si sélectionnée
      let finalPhotoUrl = undefined;
      if (photoFile) {
        finalPhotoUrl = await uploadFile(photoFile, 'students');
      }

      // 2. Enregistrement des données
      onAdd({
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        photoUrl: finalPhotoUrl
      });
      
      setFormData({
        firstName: '', lastName: '', promotion: promotions[0] || new Date().getFullYear().toString(),
        email: '', phone: '', whatsapp: '', jobTitle: '', company: '', isPresident: false
      });
      setPhotoFile(null);
      setPhotoPreview(null);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'envoi de la photo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={(e) => !loading && e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto animate-in zoom-in duration-200">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h3 className="text-xl font-bold text-gray-900">S'inscrire dans l'annuaire</h3>
          <button onClick={onClose} disabled={loading} className="p-2 text-gray-400 hover:text-gray-600 rounded-full transition-all"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 shadow-inner bg-gray-50 flex items-center justify-center group">
                {photoPreview ? (
                  <img src={photoPreview} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <User size={48} className="text-gray-300" />
                )}
                {!loading && (
                  <label className="absolute inset-0 bg-black/40 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-[10px] font-bold text-center p-2">
                    <Camera size={20} className="mb-1" />
                    Changer photo
                    <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
                  </label>
                )}
                {loading && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <Loader2 className="animate-spin text-green-600" size={24} />
                  </div>
                )}
              </div>
              <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest text-center">Photo de profil</p>
            </div>

            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Nom *</label>
                    <input required disabled={loading} value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Prénom *</label>
                    <input required disabled={loading} value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Promotion *</label>
                    <select required disabled={loading} value={formData.promotion} onChange={e => setFormData({...formData, promotion: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50">
                      {promotions.map(p => <option key={p} value={p}>Promotion {p}</option>)}
                    </select>
                  </div>
               </div>

               <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Email Professionnel *</label>
                    <input type="email" required disabled={loading} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50" />
                  </div>
                  <div className="p-3 bg-green-50 rounded-xl border border-green-100">
                    <label className="flex items-center gap-2 text-xs font-bold text-green-700 uppercase mb-1">
                      <MessageCircle size={14} />
                      Numéro WhatsApp *
                    </label>
                    <input 
                      required 
                      disabled={loading}
                      value={formData.whatsapp} 
                      onChange={e => setFormData({...formData, whatsapp: e.target.value})} 
                      className="w-full px-4 py-2 bg-white border border-green-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50" 
                      placeholder="Ex: +22507XXXXXXXX" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Téléphone Appel</label>
                    <input disabled={loading} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50" placeholder="+225 ..." />
                  </div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Poste actuel</label>
              <input disabled={loading} value={formData.jobTitle} onChange={e => setFormData({...formData, jobTitle: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50" placeholder="Ex: Chef de Projet" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Entreprise / Organisation</label>
              <input disabled={loading} value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50" placeholder="Ex: SIFCA, Ministère..." />
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
             <input 
              type="checkbox" 
              id="president"
              disabled={loading}
              checked={formData.isPresident} 
              onChange={e => setFormData({...formData, isPresident: e.target.checked})}
              className="w-5 h-5 rounded border-yellow-300 text-yellow-500 focus:ring-yellow-500"
            />
            <label htmlFor="president" className="text-sm font-bold text-yellow-800 cursor-pointer">Je suis le président de cette promotion</label>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 transition-all shadow-xl shadow-green-100 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading && <Loader2 className="animate-spin" size={20} />}
              {loading ? 'Inscription en cours...' : 'Valider mon inscription'}
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">En vous inscrivant, vous acceptez de partager vos contacts avec les autres membres de la filière.</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;
