
import React, { useState, useMemo } from 'react';
import { LibraryDoc, DocType } from '../types';
import { Search, Filter, Plus, FileDown, Eye, Trash2 } from 'lucide-react';
import AddDocModal from './AddDocModal';

interface LibrarySectionProps {
  docs: LibraryDoc[];
  onAddDoc: (doc: LibraryDoc) => void;
  isAdmin: boolean;
  onDeleteDoc: (id: string) => void;
}

const LibrarySection: React.FC<LibrarySectionProps> = ({ docs, onAddDoc, isAdmin, onDeleteDoc }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<DocType | 'All'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<LibraryDoc | null>(null);

  const filteredDocs = useMemo(() => {
    return docs.filter(doc => {
      const matchesSearch = 
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = typeFilter === 'All' || doc.type === typeFilter;
      
      return matchesSearch && matchesType;
    });
  }, [docs, searchTerm, typeFilter]);

  return (
    <div className="bg-white py-16 px-4 border-y border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="flex-1 max-w-2xl">
            <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-tight">Bibliothèque</h2>
            <p className="text-gray-600 mt-2 mb-6">Explorez les travaux de recherche, mémoires et livres spécialisés.</p>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher par titre, auteur, mots-clés..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {(['All', ...Object.values(DocType)] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                    typeFilter === type ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {type === 'All' ? 'Tous' : type + 's'}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors shadow-sm font-semibold"
            >
              <Plus size={20} />
              <span>Contribuer</span>
            </button>
          </div>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <div className="inline-flex p-4 bg-gray-100 rounded-full mb-4">
              <Search size={32} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700">Aucun document trouvé</h3>
            <p className="text-gray-500 mt-2">Essayez de modifier vos filtres ou de faire une autre recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDocs.map((doc) => (
              <div 
                key={doc.id} 
                className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img 
                    src={doc.imageUrl || `https://picsum.photos/400/300?seed=${doc.id}`} 
                    alt={doc.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-green-700 text-xs font-bold rounded-full shadow-sm">
                      {doc.type}
                    </span>
                  </div>
                </div>
                
                <div className="p-5 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{doc.year}</span>
                    {isAdmin && (
                      <button 
                        onClick={() => onDeleteDoc(doc.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium mb-3">Par {doc.author}</p>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-6 flex-grow">{doc.description}</p>
                  
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => setSelectedDoc(doc)}
                      className="flex-1 inline-flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors"
                    >
                      <Eye size={16} />
                      <span>Consulter</span>
                    </button>
                    <a 
                      href={doc.fileUrl}
                      download
                      className="inline-flex items-center justify-center bg-green-50 text-green-600 p-2 rounded-lg hover:bg-green-100 transition-colors"
                      title="Télécharger"
                    >
                      <FileDown size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AddDocModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={onAddDoc} 
      />

      {/* Detail Modal Overlay */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button 
              onClick={() => setSelectedDoc(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all"
            >
              <Plus className="rotate-45" size={24} />
            </button>
            
            <div className="p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-48 flex-shrink-0">
                   <img 
                    src={selectedDoc.imageUrl || `https://picsum.photos/400/300?seed=${selectedDoc.id}`} 
                    alt={selectedDoc.title}
                    className="w-full h-64 md:h-64 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">{selectedDoc.type}</span>
                    <span className="text-gray-400 text-sm font-medium">{selectedDoc.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{selectedDoc.title}</h3>
                  <div className="space-y-4 text-gray-600">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-1">Auteur</p>
                      <p className="font-medium text-gray-900">{selectedDoc.author}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-1">Description</p>
                      <p className="leading-relaxed">{selectedDoc.description}</p>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <a 
                      href={selectedDoc.fileUrl}
                      download
                      className="inline-flex items-center space-x-3 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-200 transition-all transform hover:scale-105"
                    >
                      <FileDown size={20} />
                      <span>Télécharger le document complet</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LibrarySection;
