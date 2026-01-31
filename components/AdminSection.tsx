
import React, { useState } from 'react';
import { Lock, LogOut, Download, AlertCircle, CheckCircle2, ShieldCheck, KeyRound, Settings2, Calendar, BookOpen, Plus, Trash2, Database } from 'lucide-react';
import { Student, AppConfig, Course } from '../types';

interface AdminSectionProps {
  isAdmin: boolean;
  onLogin: () => void;
  onLogout: () => void;
  adminPassword: string;
  onUpdatePassword: (newPass: string) => void;
  students: Student[];
  courses: Course[];
  config: AppConfig;
  onUpdateConfig: (newConfig: AppConfig) => void;
  onAddCourse: (name: string) => void;
  onDeleteCourse: (id: string) => void;
  onSeedCourses: () => void;
}

const AdminSection: React.FC<AdminSectionProps> = ({ 
  isAdmin, onLogin, onLogout, adminPassword, onUpdatePassword, students, courses, config, 
  onUpdateConfig, onAddCourse, onDeleteCourse, onSeedCourses 
}) => {
  const [loginPass, setLoginPass] = useState('');
  const [error, setError] = useState(false);
  const [newCourseName, setNewCourseName] = useState('');

  // States pour changement de mot de passe
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [pwdError, setPwdError] = useState('');
  const [pwdSuccess, setPwdSuccess] = useState(false);

  // States pour configuration promotions
  const [startYear, setStartYear] = useState(config.promotionStartYear);
  const [endYear, setEndYear] = useState(config.promotionEndYear);
  const [autoUpdate, setAutoUpdate] = useState(config.autoUpdateEndYear);
  const [configSuccess, setConfigSuccess] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginPass === adminPassword) {
      onLogin();
      setError(false);
      setLoginPass('');
    } else {
      setError(true);
    }
  };

  const handleAddCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCourseName.trim()) {
      onAddCourse(newCourseName.trim());
      setNewCourseName('');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError(''); setPwdSuccess(false);
    if (currentPass !== adminPassword) return setPwdError("Pass actuel incorrect.");
    if (newPass.length < 6) return setPwdError("6 caractères min.");
    if (newPass !== confirmPass) return setPwdError("Confirmation différente.");
    onUpdatePassword(newPass);
    setPwdSuccess(true);
    setCurrentPass(''); setNewPass(''); setConfirmPass('');
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig({ promotionStartYear: startYear, promotionEndYear: endYear, autoUpdateEndYear: autoUpdate });
    setConfigSuccess(true);
    setTimeout(() => setConfigSuccess(false), 3000);
  };

  const exportToExcel = () => {
    const headers = ["Nom", "Prénom", "Promotion", "Email", "WhatsApp", "Poste", "Entreprise"];
    const rows = students.map(s => [s.lastName, s.firstName, s.promotion, s.email, s.whatsapp || '', s.jobTitle || '', s.company || '']);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", `annuaire_agro_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex p-3 bg-white text-green-600 rounded-2xl shadow-sm border border-gray-100 mb-4">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 uppercase">Administration</h2>
        </div>

        {isAdmin ? (
          <div className="space-y-8 animate-in fade-in zoom-in duration-300">
            {/* Header Admin */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 text-green-700 rounded-full"><CheckCircle2 size={24} /></div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Session Active</h3>
                  <p className="text-sm text-gray-500">Mode modification activé pour tout le site.</p>
                </div>
              </div>
              <button onClick={onLogout} className="flex items-center justify-center space-x-2 bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-red-100 transition-all border border-red-100"><LogOut size={20} /><span>Déconnexion</span></button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* GESTION DES COURS */}
              <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <BookOpen className="text-green-600" size={24} />
                    <h4 className="font-bold text-lg text-gray-900">Gestion des Matières</h4>
                  </div>
                  {courses.length === 0 && (
                    <button onClick={onSeedCourses} className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 text-orange-600 text-[10px] font-black uppercase rounded-lg border border-orange-100 hover:bg-orange-100 transition-all">
                      <Database size={14} /> Initialiser
                    </button>
                  )}
                </div>

                <form onSubmit={handleAddCourseSubmit} className="flex gap-2 mb-6">
                  <input value={newCourseName} onChange={e => setNewCourseName(e.target.value)} placeholder="Nom du nouveau cours..." className="flex-grow px-4 py-2 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-green-500" />
                  <button type="submit" className="p-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 shadow-md shadow-green-100"><Plus size={20} /></button>
                </form>

                <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                  {courses.length === 0 ? (
                    <p className="text-center text-gray-400 py-10 italic">Aucune matière enregistrée.</p>
                  ) : (
                    courses.map(c => (
                      <div key={c.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl group border border-transparent hover:border-gray-200 transition-all">
                        <span className="text-sm font-semibold text-gray-700 truncate mr-4">{c.name}</span>
                        <button onClick={() => onDeleteCourse(c.id)} className="p-1.5 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16} /></button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* CONFIGURATION & EXPORT */}
              <div className="space-y-8">
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <Settings2 className="text-green-600" size={24} />
                    <h4 className="font-bold text-lg text-gray-900">Config Promotions</h4>
                  </div>
                  <form onSubmit={handleSaveConfig} className="grid grid-cols-2 gap-4">
                    <div className="col-span-1">
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Début</label>
                      <input type="number" value={startYear} onChange={e => setStartYear(parseInt(e.target.value))} className="w-full px-4 py-2 bg-gray-50 border rounded-xl" />
                    </div>
                    <div className="col-span-1">
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Fin</label>
                      <input type="number" value={endYear} disabled={autoUpdate} onChange={e => setEndYear(parseInt(e.target.value))} className="w-full px-4 py-2 bg-gray-50 border rounded-xl disabled:opacity-50" />
                    </div>
                    <div className="col-span-2 flex items-center gap-2 p-3 bg-green-50 rounded-xl">
                      <input type="checkbox" id="autoUp" checked={autoUpdate} onChange={e => setAutoUpdate(e.target.checked)} className="w-4 h-4 rounded text-green-600" />
                      <label htmlFor="autoUp" className="text-xs font-bold text-green-800">Actualisation auto de l'année de fin</label>
                    </div>
                    <button type="submit" className="col-span-2 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-100">Sauvegarder</button>
                  </form>
                </div>

                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl p-8 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">Export Annuaire</h4>
                    <p className="text-xs text-gray-400 font-medium">Format CSV compatible Excel.</p>
                  </div>
                  <button onClick={exportToExcel} className="p-4 bg-green-600 text-white rounded-2xl hover:bg-green-700 shadow-xl shadow-green-100 transition-all"><Download size={24} /></button>
                </div>
              </div>
            </div>

            {/* SECURITE */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl p-8 max-w-2xl mx-auto">
              <div className="flex items-center space-x-3 mb-6">
                <KeyRound className="text-green-600" size={24} />
                <h4 className="font-bold text-lg text-gray-900">Sécurité de l'Accès</h4>
              </div>
              <form onSubmit={handleChangePassword} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Mot de passe actuel</label>
                  <input type="password" value={currentPass} onChange={e => setCurrentPass(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border rounded-xl" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Nouveau</label>
                  <input type="password" value={newPass} onChange={e => setNewPass(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border rounded-xl" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Confirmer</label>
                  <input type="password" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border rounded-xl" required />
                </div>
                <button type="submit" className="col-span-2 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all">Mettre à jour le mot de passe</button>
              </form>
              {pwdError && <p className="mt-4 text-center text-xs text-red-500 font-bold">{pwdError}</p>}
              {pwdSuccess && <p className="mt-4 text-center text-xs text-green-500 font-bold">Succès !</p>}
            </div>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl max-w-md mx-auto">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Mot de passe Administrateur</label>
                <div className="relative">
                   <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                   <input type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} className={`w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-xl outline-none transition-all ${error ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-green-200'} focus:ring-4`} required />
                </div>
                {error && <p className="mt-2 text-xs text-red-500 flex items-center font-bold"><AlertCircle size={14} className="mr-1" />Incorrect.</p>}
              </div>
              <button type="submit" className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100 uppercase tracking-widest text-xs">S'identifier</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminSection;
