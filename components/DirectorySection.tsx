
import React, { useState, useMemo } from 'react';
import { Student } from '../types';
import { Mail, Phone, MessageCircle, UserPlus, Briefcase, Building2, Trash2, Filter } from 'lucide-react';
import AddStudentModal from './AddStudentModal';

interface DirectorySectionProps {
  students: Student[];
  promotions: string[];
  onAddStudent: (student: Student) => void;
  isAdmin: boolean;
  onDeleteStudent: (id: string) => void;
}

const DirectorySection: React.FC<DirectorySectionProps> = ({ students, promotions, onAddStudent, isAdmin, onDeleteStudent }) => {
  const [promoFilter, setPromoFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredStudents = useMemo(() => {
    return promoFilter === 'All' 
      ? students 
      : students.filter(s => s.promotion === promoFilter);
  }, [students, promoFilter]);

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-tight">Annuaire</h2>
            <p className="text-gray-600 mt-2">Le réseau des étudiants et anciens de la filière.</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center bg-white border border-gray-200 rounded-xl px-3 py-1.5 shadow-sm">
              <Filter size={18} className="text-gray-400 mr-2" />
              <select 
                value={promoFilter}
                onChange={(e) => setPromoFilter(e.target.value)}
                className="bg-transparent text-sm font-medium text-gray-700 outline-none pr-4"
              >
                <option value="All">Toutes les promotions</option>
                {promotions.map(p => (
                  <option key={p} value={p}>Promotion {p}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors shadow-sm font-semibold"
            >
              <UserPlus size={20} />
              <span>S'ajouter à l'annuaire</span>
            </button>
          </div>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 italic">Aucun profil enregistré pour cette promotion.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStudents.map((student) => (
              <div key={student.id} className="relative group bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300">
                {student.isPresident && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-yellow-900 text-[10px] font-black uppercase rounded-full shadow-md z-10 border border-yellow-500">
                    Président de Promo
                  </div>
                )}
                
                {isAdmin && (
                  <button 
                    onClick={() => onDeleteStudent(student.id)}
                    className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>
                )}

                <div className="relative w-24 h-24 mb-4">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md bg-gray-100">
                    <img 
                      src={student.photoUrl || `https://ui-avatars.com/api/?name=${student.firstName}+${student.lastName}&background=059669&color=fff`} 
                      alt={`${student.firstName} ${student.lastName}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900">{student.lastName} {student.firstName}</h3>
                <p className="text-green-600 font-bold text-sm mb-4">Promotion {student.promotion}</p>
                
                <div className="w-full space-y-3 mb-6 flex-grow">
                  {student.jobTitle && (
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                      <Briefcase size={14} className="text-gray-400" />
                      <span className="font-medium">{student.jobTitle}</span>
                    </div>
                  )}
                  {student.company && (
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 italic">
                      <Building2 size={14} className="text-gray-400" />
                      <span>{student.company}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-center space-x-2 w-full pt-4 border-t border-gray-100">
                  <a href={`mailto:${student.email}`} className="p-2 bg-gray-50 text-gray-500 rounded-lg hover:bg-green-50 hover:text-green-600 transition-all" title="Email">
                    <Mail size={20} />
                  </a>
                  {student.phone && (
                    <a href={`tel:${student.phone}`} className="p-2 bg-gray-50 text-gray-500 rounded-lg hover:bg-green-50 hover:text-green-600 transition-all" title="Téléphone">
                      <Phone size={20} />
                    </a>
                  )}
                  {student.whatsapp && (
                    <a href={`https://wa.me/${student.whatsapp.replace(/\+/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 text-gray-500 rounded-lg hover:bg-green-50 hover:text-green-600 transition-all" title="WhatsApp">
                      <MessageCircle size={20} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AddStudentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        promotions={promotions}
        onAdd={onAddStudent}
      />
    </div>
  );
};

export default DirectorySection;
