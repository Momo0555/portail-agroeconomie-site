
import React, { useState } from 'react';
import { X, Upload, Image as ImageIcon, Loader2, CheckCircle } from 'lucide-react';
import { DocType, LibraryDoc } from '../types';
import { uploadFile } from '../supabaseClient';

interface AddDocModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (doc: LibraryDoc) => void;
}

const AddDocModal: React.FC<AddDocModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    type: DocType.MEMOIRE,
    description: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    try {
      setLoading(true);

      // 1. Upload du document PDF
      const docUrl = await uploadFile(selectedFile, 'library/documents');

      // 2. Upload de l'image de couverture si présente
      let finalImageUrl = undefined;
      if (imageFile) {
        finalImageUrl = await uploadFile(imageFile, 'library/covers');
      }

      // 3. Appel du callback onAdd avec les URLs Cloud
      onAdd({
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        imageUrl: finalImageUrl,
        fileUrl: docUrl,
        createdAt: new Date().toISOString()
      });
      
      // Reset
      setFormData({ title: '', author: '', year: new Date().getFullYear(), type: DocType.MEMOIRE, description: '' });
      setSelectedFile(null);
      setImageFile(null);
      setImagePreview(null);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue lors de l'upload vers le serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={(e) => !loading && e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden max-h-[95vh] overflow-y-auto">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
          <h3 className="text-lg font-bold text-gray-900">Contribuer à la bibliothèque</h3>
          <button onClick={onClose} disabled={loading} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-white transition-all"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
               <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Titre du document *</label>
                <input required disabled={loading} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none disabled:opacity-50" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Auteur *</label>
                <input required disabled={loading} value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none disabled:opacity-50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Type *</label>
                  <select disabled={loading} value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as DocType})} className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none disabled:opacity-50">
                    {Object.values(DocType).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Année *</label>
                  <input type="number" disabled={loading} required value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none disabled:opacity-50" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Image de couverture</label>
              <div className="relative h-48 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl overflow-hidden group">
                {imagePreview ? (
                  <>
                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                    {!loading && (
                      <button type="button" onClick={() => {setImagePreview(null); setImageFile(null);}} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <X size={14} />
                      </button>
                    )}
                  </>
                ) : (
                  <label className={`flex flex-col items-center justify-center h-full ${loading ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-gray-100'}`}>
                    <ImageIcon size={32} className="text-gray-300" />
                    <span className="text-xs text-gray-400 mt-2">Format 4:3 conseillé</span>
                    <input type="file" accept="image/*" disabled={loading} className="hidden" onChange={handleImageChange} />
                  </label>
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Résumé / Description *</label>
            <textarea required disabled={loading} rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none resize-none disabled:opacity-50" placeholder="Brève présentation du document..." />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Fichier PDF/DOC *</label>
            <label className={`flex items-center space-x-3 p-4 border rounded-xl transition-all ${loading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${selectedFile ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 hover:border-green-300'}`}>
              {selectedFile ? <CheckCircle size={20} className="text-green-600" /> : <Upload size={20} className="text-gray-400" />}
              <span className="text-sm font-medium">{selectedFile ? selectedFile.name : 'Sélectionner le document'}</span>
              <input type="file" disabled={loading} className="hidden" onChange={e => setSelectedFile(e.target.files?.[0] || null)} required />
            </label>
          </div>

          <button 
            type="submit" 
            disabled={loading || !selectedFile}
            className="w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading && <Loader2 className="animate-spin" size={20} />}
            {loading ? 'Publication en cours...' : 'Publier dans la bibliothèque'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDocModal;
