
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InstitutionSection from './components/InstitutionSection';
import CourseSection from './components/CourseSection';
import LibrarySection from './components/LibrarySection';
import DirectorySection from './components/DirectorySection';
import OffersSection from './components/OffersSection';
import AdminSection from './components/AdminSection';
import Footer from './components/Footer';
import { AppData, LibraryDoc, Student, AppConfig, Offer, Course } from './types';
import { ChevronUp, Loader2, AlertTriangle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { INITIAL_DATA, COURSE_NAMES } from './constants';

const App: React.FC = () => {
  const [data, setData] = useState<AppData>(INITIAL_DATA);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('agro_is_admin') === 'true');
  const [adminPassword, setAdminPassword] = useState(() => localStorage.getItem('agro_admin_password') || 'admin123');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [
        { data: courses },
        { data: library },
        { data: directory },
        { data: offers },
        { data: config }
      ] = await Promise.all([
        supabase.from('courses').select('*, files:course_files(*)'),
        supabase.from('library').select('*').order('created_at', { ascending: false }),
        supabase.from('students').select('*').order('last_name', { ascending: true }),
        supabase.from('offers').select('*').order('created_at', { ascending: false }),
        supabase.from('config').select('*').maybeSingle()
      ]);

      setData({
        courses: courses || [],
        library: library || [],
        directory: directory || [],
        offers: offers || [],
        config: config || INITIAL_DATA.config
      });
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSupabaseConfigured) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, []);

  const promotions = useMemo(() => {
    const start = data.config.promotionStartYear;
    const end = data.config.promotionEndYear;
    const list = [];
    for (let i = end; i >= start; i--) {
      list.push(i.toString());
    }
    return list;
  }, [data.config.promotionStartYear, data.config.promotionEndYear]);

  // Actions CRUD Cours
  const handleAddCourse = async (name: string) => {
    const id = `c-${Date.now()}`;
    const { data: inserted, error } = await supabase.from('courses').insert([{ id, name }]).select().single();
    if (!error && inserted) {
      setData(prev => ({ ...prev, courses: [...prev.courses, { ...inserted, files: [] }].sort((a,b) => a.name.localeCompare(b.name)) }));
    }
  };

  const handleDeleteCourse = async (id: string) => {
    if (!window.confirm("Attention : Supprimer cette matière supprimera TOUS les fichiers associés. Continuer ?")) return;
    const { error } = await supabase.from('courses').delete().eq('id', id);
    if (!error) {
      setData(prev => ({ ...prev, courses: prev.courses.filter(c => c.id !== id) }));
    }
  };

  const seedInitialCourses = async () => {
    if (!window.confirm("Voulez-vous charger les 22 matières par défaut de la filière ?")) return;
    setLoading(true);
    try {
      const coursePayload = COURSE_NAMES.map((name, index) => ({ id: `c-init-${index}`, name }));
      const { error } = await supabase.from('courses').insert(coursePayload);
      if (error) throw error;
      await fetchData();
    } catch (err) {
      alert("Erreur lors de l'initialisation.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddFile = async (courseId: string, fileData: any) => {
    const { data: inserted, error } = await supabase.from('course_files').insert([{ ...fileData, course_id: courseId }]).select().single();
    if (!error && inserted) {
      setData(prev => ({
        ...prev,
        courses: prev.courses.map(c => c.id === courseId ? { ...c, files: [...c.files, inserted] } : c)
      }));
    }
  };

  const handleAddDoc = async (doc: LibraryDoc) => {
    const { data: inserted, error } = await supabase.from('library').insert([doc]).select().single();
    if (!error && inserted) setData(prev => ({ ...prev, library: [inserted, ...prev.library] }));
  };

  const handleAddStudent = async (student: Student) => {
    const { data: inserted, error } = await supabase.from('students').insert([student]).select().single();
    if (!error && inserted) setData(prev => ({ ...prev, directory: [inserted, ...prev.directory] }));
  };

  const handleAddOffer = async (offer: Offer) => {
    const { data: inserted, error } = await supabase.from('offers').insert([offer]).select().single();
    if (!error && inserted) setData(prev => ({ ...prev, offers: [inserted, ...prev.offers] }));
  };

  const handleUpdateConfig = async (newConfig: AppConfig) => {
    const { error } = await supabase.from('config').upsert({ id: 1, ...newConfig });
    if (!error) setData(prev => ({ ...prev, config: newConfig }));
  };

  const handleDeleteItem = async (type: 'courseFile' | 'library' | 'student' | 'offer', id: string, parentId?: string) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) return;
    let tableName = type === 'courseFile' ? 'course_files' : type === 'library' ? 'library' : type === 'student' ? 'students' : 'offers';
    const { error } = await supabase.from(tableName).delete().eq('id', id);
    if (!error) {
      setData(prev => {
        if (type === 'courseFile') {
          return { ...prev, courses: prev.courses.map(c => c.id === parentId ? { ...c, files: c.files.filter(f => f.id !== id) } : c) };
        }
        const key = type === 'library' ? 'library' : type === 'student' ? 'directory' : 'offers';
        return { ...prev, [key]: (prev as any)[key].filter((item: any) => item.id !== id) };
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!loading && !isSupabaseConfigured) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl max-w-md border border-orange-100">
          <AlertTriangle className="w-16 h-16 text-orange-500 mx-auto mb-6" />
          <h1 className="text-2xl font-black text-gray-900 mb-4">Configuration Requise</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">Connectez votre application à Supabase dans <code className="bg-gray-100 px-2 py-1 rounded text-green-700">supabaseClient.ts</code>.</p>
          <button onClick={() => window.location.reload()} className="w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all">Réessayer</button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-12 h-12 text-green-600 animate-spin mb-4" />
        <p className="text-gray-600 font-bold animate-pulse">Synchronisation avec le cloud...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAdmin={isAdmin} onLogout={() => { setIsAdmin(false); localStorage.setItem('agro_is_admin', 'false'); }} />
      <main className="flex-grow">
        <section id="accueil"><Hero /></section>
        <InstitutionSection />
        <section id="cours">
          <CourseSection 
            courses={data.courses} 
            onAddFile={handleAddFile}
            isAdmin={isAdmin}
            onDeleteFile={handleDeleteItem}
          />
        </section>
        <section id="bibliotheque">
          <LibrarySection docs={data.library} onAddDoc={handleAddDoc} isAdmin={isAdmin} onDeleteDoc={(id) => handleDeleteItem('library', id)} />
        </section>
        <section id="offres">
          <OffersSection offers={data.offers} onAddOffer={handleAddOffer} isAdmin={isAdmin} onDeleteOffer={(id) => handleDeleteItem('offer', id)} />
        </section>
        <section id="annuaire">
          <DirectorySection students={data.directory} promotions={promotions} onAddStudent={handleAddStudent} isAdmin={isAdmin} onDeleteStudent={(id) => handleDeleteItem('student', id)} />
        </section>
        <section id="administration" className="bg-white">
          <AdminSection 
            isAdmin={isAdmin} 
            onLogin={() => { setIsAdmin(true); localStorage.setItem('agro_is_admin', 'true'); }} 
            onLogout={() => { setIsAdmin(false); localStorage.setItem('agro_is_admin', 'false'); }}
            adminPassword={adminPassword}
            onUpdatePassword={(p) => { setAdminPassword(p); localStorage.setItem('agro_admin_password', p); }}
            students={data.directory}
            courses={data.courses}
            config={data.config}
            onUpdateConfig={handleUpdateConfig}
            onAddCourse={handleAddCourse}
            onDeleteCourse={handleDeleteCourse}
            onSeedCourses={seedInitialCourses}
          />
        </section>
      </main>
      <Footer />
      {showScrollTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 p-3 bg-green-600 text-white rounded-full shadow-lg z-50 transform hover:scale-110"><ChevronUp size={24} /></button>
      )}
    </div>
  );
};

export default App;
