
import React, { useState } from 'react';
import { X, Upload, CheckCircle, Loader2 } from 'lucide-react';
import { FileType } from '../types';
import { uploadFile } from '../supabaseClient';

interface AddFileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (file: any) => void;
  courseName: string;
}

const AddFileModal: React.FC<AddFileModalProps> = ({ isOpen, onClose, onAdd, courseName }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    type: FileType.COURS,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    try {
      setLoading(true);
      // 1. Upload vers Supabase Storage
      const publicUrl = await uploadFile(selectedFile, 'courses');

      // 2. Envoyer l'objet final
      onAdd({
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        fileUrl: publicUrl,
        createdAt: new Date().toISOString()
      });
      
      setFormData({ title: '', author: '', year: new Date().getFullYear(), type: FileType.COURS });
      setSelectedFile(null);
      onClose();
    } catch (err) {
      alert("Erreur lors de l'upload du fichier.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Ajouter un fichier</h3>
            <p className="text-xs text-gray-500 font-medium">Matière : {courseName}</p>
          </div>
          <button onClick={onClose} disabled={loading} className="p-2 text-gray-400 hover:text-gray-600 rounded-full transition-all"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Titre du fichier *</label>
            <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Auteur</label>
              <input value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Type *</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as FileType})} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none">
                {Object.values(FileType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Fichier (PDF recommandé) *</label>
            <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
              selectedFile ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
            }`}>
              {selectedFile ? (
                <div className="flex flex-col items-center text-green-600">
                  <CheckCircle size={32} />
                  <span className="mt-2 text-sm font-medium">{selectedFile.name}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center text-gray-400">
                  <Upload size={32} />
                  <span className="mt-2 text-sm font-medium">Cliquez pour parcourir</span>
                </div>
              )}
              <input type="file" className="hidden" disabled={loading} onChange={e => setSelectedFile(e.target.files?.[0] || null)} />
            </label>
          </div>

          <button
            type="submit"
            disabled={!selectedFile || loading}
            className="w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : null}
            {loading ? 'Téléchargement...' : 'Enregistrer sur le cloud'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFileModal;
