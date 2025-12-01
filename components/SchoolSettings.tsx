import React, { useState } from 'react';
import { 
  Building, Calendar, Layers, AlertCircle, Save, Plus, 
  Trash2, Lock, CheckCircle2, AlertTriangle, BookOpen 
} from 'lucide-react';

interface SettingsProps {
  isDarkMode: boolean;
}

export const SchoolSettings: React.FC<SettingsProps> = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState('identity');

  // Mock Data States
  const [schoolInfo, setSchoolInfo] = useState({
    name: "Lycée Classique d'Abidjan",
    acronym: "LCA",
    address: "Cocody, Avenue Jean Mermoz",
    phone: "+225 27 22 44 55 66",
    email: "direction@lca.edu.ci",
    type: "Secondaire Général",
  });

  const [periods, setPeriods] = useState([
    { id: 1, name: 'Trimestre 1', start: '2023-09-11', end: '2023-12-22', lock: '2024-01-05', status: 'closed' },
    { id: 2, name: 'Trimestre 2', start: '2024-01-08', end: '2024-03-29', lock: '2024-04-05', status: 'active' },
    { id: 3, name: 'Trimestre 3', start: '2024-04-15', end: '2024-06-15', lock: '2024-06-30', status: 'future' },
  ]);

  const [cycles, setCycles] = useState([
    { id: 'pc', name: 'Premier Cycle (Collège)', active: true, levels: ['6ème', '5ème', '4ème', '3ème'] },
    { id: 'sc', name: 'Second Cycle (Lycée)', active: true, levels: ['2nde', '1ère', 'Terminale'] },
    { id: 'tech', name: 'Enseignement Technique', active: false, levels: [] },
  ]);

  const inputClass = `w-full px-4 py-2 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${
    isDarkMode ? 'border-slate-700 focus:border-transparent' : 'border-slate-300'
  }`;
  
  const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";
  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm";

  const renderIdentityTab = () => (
    <div className="space-y-6">
      <div className={cardClass}>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Building className="text-brand-primary" size={20} />
          Informations Générales
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Nom de l'établissement</label>
            <input 
              type="text" 
              value={schoolInfo.name} 
              onChange={(e) => setSchoolInfo({...schoolInfo, name: e.target.value})}
              className={inputClass} 
            />
          </div>
          <div>
            <label className={labelClass}>Sigle / Acronyme</label>
            <input 
              type="text" 
              value={schoolInfo.acronym} 
              onChange={(e) => setSchoolInfo({...schoolInfo, acronym: e.target.value})}
              className={inputClass} 
            />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Adresse Géographique</label>
            <input 
              type="text" 
              value={schoolInfo.address} 
              onChange={(e) => setSchoolInfo({...schoolInfo, address: e.target.value})}
              className={inputClass} 
            />
          </div>
          <div>
            <label className={labelClass}>Téléphone Administratif</label>
            <input 
              type="tel" 
              value={schoolInfo.phone} 
              onChange={(e) => setSchoolInfo({...schoolInfo, phone: e.target.value})}
              className={inputClass} 
            />
          </div>
          <div>
            <label className={labelClass}>Email Officiel</label>
            <input 
              type="email" 
              value={schoolInfo.email} 
              onChange={(e) => setSchoolInfo({...schoolInfo, email: e.target.value})}
              className={inputClass} 
            />
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Identité Visuelle</h3>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-600">
             <span className="text-2xl font-bold text-slate-400">LOGO</span>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
              Formats acceptés : PNG, JPG. Fond transparent recommandé.<br/>
              Taille max : 2 Mo.
            </p>
            <button className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors text-slate-700 dark:text-slate-200">
              Changer le logo
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPeriodsTab = () => (
    <div className={cardClass}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="text-brand-primary" size={20} />
            Découpage de l'Année Scolaire
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Définissez les dates limites de saisie des notes pour les enseignants.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Période</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Date Début</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Date Fin</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Verrouillage Saisie</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {periods.map((period) => (
              <tr key={period.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <td className="py-4 px-4 font-medium text-slate-900 dark:text-white">{period.name}</td>
                <td className="py-4 px-4">
                   <input type="date" defaultValue={period.start} className="bg-transparent text-slate-600 dark:text-slate-300 outline-none focus:text-brand-primary" />
                </td>
                <td className="py-4 px-4">
                   <input type="date" defaultValue={period.end} className="bg-transparent text-slate-600 dark:text-slate-300 outline-none focus:text-brand-primary" />
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded-lg w-fit">
                    <Lock size={14} />
                    <input type="date" defaultValue={period.lock} className="bg-transparent text-sm font-medium outline-none" />
                  </div>
                </td>
                <td className="py-4 px-4">
                  {period.status === 'active' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">En cours</span>}
                  {period.status === 'closed' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">Clôturé</span>}
                  {period.status === 'future' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">À venir</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-900/30 flex items-start gap-3">
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <p className="text-sm text-amber-800 dark:text-amber-200">
          Attention : Modifier la date de verrouillage d'une période passée (Trimestre 1) permettra aux enseignants de modifier les notes historiques. Cette action sera tracée dans les logs.
        </p>
      </div>
    </div>
  );

  const renderStructureTab = () => (
    <div className="space-y-6">
       <div className={cardClass}>
         <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Layers className="text-brand-primary" size={20} />
            Cycles & Niveaux
         </h3>
         <div className="space-y-4">
            {cycles.map((cycle) => (
              <div key={cycle.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:border-brand-primary dark:hover:border-brand-primary transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${cycle.active ? 'bg-brand-primary' : 'bg-slate-300 dark:bg-slate-600'}`}>
                      <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${cycle.active ? 'translate-x-4' : 'translate-x-0'}`}></div>
                    </div>
                    <span className={`font-semibold ${cycle.active ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
                      {cycle.name}
                    </span>
                  </div>
                  {cycle.active && <button className="text-brand-primary text-sm font-medium hover:underline">+ Ajouter niveau</button>}
                </div>
                
                {cycle.active && (
                  <div className="flex flex-wrap gap-2 ml-13 pl-13 mt-2">
                    {cycle.levels.map(level => (
                      <span key={level} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm border border-slate-200 dark:border-slate-600 flex items-center gap-2 group">
                        {level}
                        <Trash2 size={12} className="text-slate-400 hover:text-red-500 cursor-pointer hidden group-hover:block" />
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
         </div>
       </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-10">
      
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Paramètres École</h1>
          <p className="text-slate-500 dark:text-slate-400">Configuration générale de l'environnement académique.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30">
          <Save size={18} />
          Enregistrer les modifications
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'identity', label: 'Identité', icon: <Building size={18} /> },
          { id: 'periods', label: 'Année & Périodes', icon: <Calendar size={18} /> },
          { id: 'structure', label: 'Structure Pédagogique', icon: <Layers size={18} /> },
          { id: 'alerts', label: 'Seuils & Alertes', icon: <AlertCircle size={18} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
              ${activeTab === tab.id 
                ? 'border-brand-primary text-brand-primary' 
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
              }
            `}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="min-h-[400px]">
        {activeTab === 'identity' && renderIdentityTab()}
        {activeTab === 'periods' && renderPeriodsTab()}
        {activeTab === 'structure' && renderStructureTab()}
        {activeTab === 'alerts' && (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
            <AlertTriangle className="mx-auto text-slate-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Configuration Avancée</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-2">
              La gestion des seuils financiers et des alertes de décrochage sera disponible dans la version 10.1.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default SchoolSettings;