
import React, { useState } from 'react';
import { 
  Layers, BookOpen, Users, Edit2, Plus, Trash2, 
  ChevronRight, Calculator, GraduationCap, ArrowRight 
} from 'lucide-react';

interface ClassesSubjectsProps {
  isDarkMode: boolean;
}

// Mock Data
const LEVELS = [
  { 
    id: '6eme', 
    name: 'Niveau 6ème', 
    cycle: 'Collège',
    headcount: 245,
    classes: [
      { id: '6A', name: '6ème A', students: 48, mainTeacher: 'M. KONAN (Français)' },
      { id: '6B', name: '6ème B', students: 52, mainTeacher: 'Mme TOURE (Anglais)' },
      { id: '6C', name: '6ème C', students: 50, mainTeacher: 'M. KOFFI (HG)' },
      { id: '6D', name: '6ème D', students: 45, mainTeacher: 'Non défini' },
      { id: '6E', name: '6ème E', students: 50, mainTeacher: 'Non défini' },
    ]
  },
  { 
    id: '3eme', 
    name: 'Niveau 3ème', 
    cycle: 'Collège',
    headcount: 180,
    classes: [
      { id: '3A', name: '3ème A', students: 60, mainTeacher: 'M. DIALLO (Maths)' },
      { id: '3B', name: '3ème B', students: 58, mainTeacher: 'Mme YEO (SVT)' },
      { id: '3C', name: '3ème C', students: 62, mainTeacher: 'M. KOUASSI (PC)' },
    ]
  },
  { 
    id: '2ndeC', 
    name: '2nde Scientifique (C)', 
    cycle: 'Lycée',
    headcount: 120,
    classes: [
      { id: '2C1', name: '2nde C1', students: 60, mainTeacher: 'M. ZORRO (Maths)' },
      { id: '2C2', name: '2nde C2', students: 60, mainTeacher: 'M. TRAORE (PC)' },
    ]
  },
  { 
    id: 'TleD', 
    name: 'Terminale D', 
    cycle: 'Lycée',
    headcount: 90,
    classes: [
      { id: 'TD1', name: 'Tle D1', students: 45, mainTeacher: 'M. CISSE (SVT)' },
      { id: 'TD2', name: 'Tle D2', students: 45, mainTeacher: 'Mme KONE (Philo)' },
    ]
  }
];

const SUBJECTS_CONFIG = {
  '6eme': [
    { id: 1, name: 'Français', category: 'Littéraire', coeff: 3, unit: 'UP Lettres' },
    { id: 2, name: 'Mathématiques', category: 'Scientifique', coeff: 3, unit: 'UP Maths' },
    { id: 3, name: 'Anglais', category: 'Littéraire', coeff: 2, unit: 'UP Langues' },
    { id: 4, name: 'Hist-Géo', category: 'Littéraire', coeff: 2, unit: 'UP HG' },
    { id: 5, name: 'SVT', category: 'Scientifique', coeff: 2, unit: 'UP SVT' },
    { id: 6, name: 'EPS', category: 'Autre', coeff: 1, unit: 'UP Sport' },
    { id: 7, name: 'Arts Plastiques', category: 'Autre', coeff: 1, unit: 'UP Arts' },
    { id: 8, name: 'EDHC', category: 'Autre', coeff: 1, unit: 'UP EDHC' },
  ],
  '2ndeC': [
    { id: 1, name: 'Mathématiques', category: 'Scientifique', coeff: 5, unit: 'UP Maths' },
    { id: 2, name: 'Physique-Chimie', category: 'Scientifique', coeff: 5, unit: 'UP PC' },
    { id: 3, name: 'SVT', category: 'Scientifique', coeff: 4, unit: 'UP SVT' },
    { id: 4, name: 'Français', category: 'Littéraire', coeff: 3, unit: 'UP Lettres' },
    { id: 5, name: 'Anglais', category: 'Littéraire', coeff: 2, unit: 'UP Langues' },
    { id: 6, name: 'Hist-Géo', category: 'Littéraire', coeff: 2, unit: 'UP HG' },
    { id: 7, name: 'EPS', category: 'Autre', coeff: 1, unit: 'UP Sport' },
    { id: 8, name: 'Informatique', category: 'Scientifique', coeff: 2, unit: 'UP TICE' },
  ]
};

export const ClassesSubjectsModule: React.FC<ClassesSubjectsProps> = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState<'structure' | 'subjects'>('structure');
  const [selectedLevelId, setSelectedLevelId] = useState('2ndeC');

  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors";
  const inputClass = `px-3 py-1.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${isDarkMode ? 'border-slate-700' : 'border-slate-300'}`;

  // --- TAB: STRUCTURE (Classes) ---
  const renderStructure = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="text-brand-primary" />
            Structure des Classes
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Gestion des niveaux, séries et professeurs principaux.</p>
        </div>
        <button className="bg-brand-primary text-white px-4 py-2 rounded-lg font-medium shadow-lg shadow-blue-500/30 flex items-center gap-2">
          <Plus size={18} /> Nouvelle Classe
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {LEVELS.map((level) => (
          <div key={level.id} className={cardClass}>
            {/* Level Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 rounded-t-2xl">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                   <GraduationCap size={20} className="text-brand-primary" />
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-900 dark:text-white">{level.name}</h3>
                   <span className="text-xs text-slate-500">{level.cycle} • {level.headcount} Élèves</span>
                 </div>
               </div>
               <button className="text-sm text-brand-primary font-medium hover:underline">
                 + Ajouter une classe
               </button>
            </div>

            {/* Classes Grid */}
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {level.classes.map((cls) => (
                <div key={cls.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:border-brand-primary dark:hover:border-brand-primary transition-colors group cursor-pointer relative bg-white dark:bg-slate-900">
                   <div className="flex justify-between items-start mb-2">
                     <span className="text-lg font-bold text-slate-800 dark:text-white">{cls.name}</span>
                     <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs px-2 py-1 rounded-full font-medium">
                       {cls.students} élèves
                     </span>
                   </div>
                   
                   <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-2">
                     <Users size={14} />
                     <span className={cls.mainTeacher === 'Non défini' ? 'italic text-red-400' : ''}>
                       PP: {cls.mainTeacher}
                     </span>
                   </div>

                   {/* Hover Actions */}
                   <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                     <button className="p-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded hover:text-brand-primary">
                       <Edit2 size={14} />
                     </button>
                   </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- TAB: SUBJECTS (Matières & Coeffs) ---
  const renderSubjects = () => {
    // Fallback to empty array if config doesn't exist for selected level
    const currentSubjects = SUBJECTS_CONFIG[selectedLevelId as keyof typeof SUBJECTS_CONFIG] || [];
    
    return (
      <div className="space-y-6 animate-fade-in">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="text-brand-primary" />
              Matières & Coefficients
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Définissez les poids pédagogiques par niveau ou série.</p>
          </div>
          
          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
             <span className="text-sm font-medium text-slate-500 px-2">Niveau :</span>
             <select 
               value={selectedLevelId}
               onChange={(e) => setSelectedLevelId(e.target.value)}
               className="bg-slate-100 dark:bg-slate-900 border-none rounded-lg px-4 py-1.5 text-sm font-bold text-slate-800 dark:text-white outline-none cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
             >
               {LEVELS.map(l => (
                 <option key={l.id} value={l.id}>{l.name}</option>
               ))}
             </select>
          </div>
        </div>

        <div className={cardClass}>
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
                   <th className="p-4 font-semibold">Matière</th>
                   <th className="p-4 font-semibold">Unité Pédagogique</th>
                   <th className="p-4 font-semibold">Famille</th>
                   <th className="p-4 font-semibold w-32 text-center">Coefficient</th>
                   <th className="p-4 font-semibold text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                 {currentSubjects.map((sub) => (
                   <tr key={sub.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                     <td className="p-4 font-medium text-slate-900 dark:text-white">
                       {sub.name}
                     </td>
                     <td className="p-4 text-sm text-slate-600 dark:text-slate-300">
                       <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                         {sub.unit}
                       </span>
                     </td>
                     <td className="p-4">
                        <span className={`text-xs px-2 py-1 rounded font-medium ${
                          sub.category === 'Scientifique' ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' :
                          sub.category === 'Littéraire' ? 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' :
                          'text-slate-600 bg-slate-50 dark:bg-slate-700/50'
                        }`}>
                          {sub.category}
                        </span>
                     </td>
                     <td className="p-4 text-center">
                        <div className="inline-block relative">
                          <input 
                            type="number" 
                            defaultValue={sub.coeff} 
                            min="1" max="10"
                            className="w-16 text-center font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg py-1 focus:border-brand-primary outline-none"
                          />
                        </div>
                     </td>
                     <td className="p-4 text-right">
                       <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                         <Trash2 size={18} />
                       </button>
                     </td>
                   </tr>
                 ))}
                 
                 {/* Add Row */}
                 <tr className="bg-slate-50/50 dark:bg-slate-900/20 border-t-2 border-slate-100 dark:border-slate-800 border-dashed">
                   <td className="p-4" colSpan={3}>
                     <div className="flex items-center gap-2 text-slate-400 italic text-sm">
                       <Plus size={18} />
                       Ajouter une nouvelle matière à ce niveau...
                     </div>
                   </td>
                   <td className="p-4 text-center">
                     <button className="text-brand-primary text-sm font-bold hover:underline">Ajouter</button>
                   </td>
                   <td></td>
                 </tr>
               </tbody>
             </table>
           </div>
           
           <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl flex justify-between items-center">
              <div className="text-sm text-slate-500">
                Total Coefficients : <span className="font-bold text-slate-900 dark:text-white">{currentSubjects.reduce((acc, curr) => acc + curr.coeff, 0)}</span>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-sm font-bold shadow-md hover:opacity-90 transition-opacity">
                <Calculator size={16} />
                Simuler une moyenne
              </button>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10">
       {/* Navigation Tabs */}
       <div className="flex overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'structure', label: 'Classes & Niveaux', icon: <Layers size={18} /> },
          { id: 'subjects', label: 'Matières & Coeffs', icon: <BookOpen size={18} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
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

      {activeTab === 'structure' ? renderStructure() : renderSubjects()}
    </div>
  );
};
