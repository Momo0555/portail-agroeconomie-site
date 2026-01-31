
import React, { useState, useMemo } from 'react';
import { Course, CourseFile, FileType } from '../types';
import { FileText, Download, Plus, Trash2, Search, Info } from 'lucide-react';
import AddFileModal from './AddFileModal';

interface CourseSectionProps {
  courses: Course[];
  onAddFile: (courseId: string, file: any) => void;
  isAdmin: boolean;
  onDeleteFile: (type: 'courseFile', id: string, parentId?: string) => void;
}

const CourseSection: React.FC<CourseSectionProps> = ({ courses, onAddFile, isAdmin, onDeleteFile }) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || '');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const selectedCourse = useMemo(() => 
    courses.find(c => c.id === selectedCourseId), 
    [courses, selectedCourseId]
  );

  const stats = useMemo(() => {
    const totalFiles = courses.reduce((acc, c) => acc + c.files.length, 0);
    return {
      totalCourses: courses.length,
      totalFiles,
      lastUpdate: totalFiles > 0 ? 'Aujourd\'hui' : 'Aucune'
    };
  }, [courses]);

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-tight">Cours</h2>
            <p className="text-gray-600 mt-2">Consultez et enrichissez les ressources par matière.</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 grid grid-cols-3 gap-8">
            <div className="text-center">
              <span className="block text-2xl font-bold text-green-600">{stats.totalCourses}</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Matières</span>
            </div>
            <div className="text-center border-x border-gray-100 px-8">
              <span className="block text-2xl font-bold text-green-600">{stats.totalFiles}</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Supports</span>
            </div>
            <div className="text-center">
              <span className="block text-sm font-bold text-gray-900">{stats.lastUpdate}</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Activité</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[500px]">
          {/* Sidebar - Course List */}
          <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="p-4 bg-gray-50 border-b border-gray-200">
              <h3 className="font-semibold text-gray-700">Liste des matières</h3>
            </div>
            <div className="flex-grow overflow-y-auto max-h-[600px]">
              {courses.map(course => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`w-full text-left p-4 transition-colors hover:bg-green-50 border-b border-gray-100 last:border-0 ${
                    selectedCourseId === course.id ? 'bg-green-50 border-l-4 border-l-green-600' : 'bg-white'
                  }`}
                >
                  <span className={`font-medium ${selectedCourseId === course.id ? 'text-green-700' : 'text-gray-700'}`}>
                    {course.name}
                  </span>
                  <span className="block text-xs text-gray-400 mt-1">{course.files.length} fichier(s)</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content - Files List */}
          <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            {selectedCourse ? (
              <>
                <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-white sticky top-0 z-10">
                  <h3 className="text-xl font-bold text-gray-900">{selectedCourse.name}</h3>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm"
                  >
                    <Plus size={18} />
                    <span>Contribuer</span>
                  </button>
                </div>

                <div className="p-6 flex-grow">
                  {selectedCourse.files.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                      <FileText size={48} className="mb-4 opacity-20" />
                      <p className="text-lg">Aucun fichier disponible pour ce cours.</p>
                      <p className="text-sm mt-1">Soyez le premier à contribuer !</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedCourse.files.map(file => (
                        <div key={file.id} className="group relative bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition-all">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1 p-2 bg-green-100 text-green-700 rounded-md">
                                <FileText size={20} />
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-900 line-clamp-1">{file.title}</h4>
                                <div className="flex items-center space-x-2 mt-1">
                                  <span className="text-xs font-bold px-2 py-0.5 bg-green-200 text-green-800 rounded uppercase">
                                    {file.type}
                                  </span>
                                  <span className="text-xs text-gray-500">{file.year}</span>
                                </div>
                                {file.author && <p className="text-xs text-gray-500 mt-1 italic">Par {file.author}</p>}
                              </div>
                            </div>
                            <div className="flex flex-col space-y-2">
                                <a 
                                  href={file.fileUrl} 
                                  download
                                  className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                                  title="Télécharger"
                                >
                                  <Download size={20} />
                                </a>
                                {isAdmin && (
                                  <button
                                    onClick={() => onDeleteFile('courseFile', file.id, selectedCourse.id)}
                                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                    title="Supprimer"
                                  >
                                    <Trash2 size={20} />
                                  </button>
                                )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <Search size={48} className="mb-4 opacity-20" />
                <p>Sélectionnez une matière pour voir les fichiers.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AddFileModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={(file) => {
          if (selectedCourseId) onAddFile(selectedCourseId, file);
        }}
        courseName={selectedCourse?.name || ''}
      />
    </div>
  );
};

export default CourseSection;
