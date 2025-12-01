
import React, { useState } from 'react';
import { 
  Users, UserPlus, FileSpreadsheet, Search, Filter, 
  Upload, AlertTriangle, CheckCircle2, Download, MoreHorizontal,
  ChevronRight, ArrowRight, X, FileText
} from 'lucide-react';

interface StudentsModuleProps {
  isDarkMode: boolean;
}

// Mock Data
const STUDENTS = [
  { id: 1, matricule: '24-0012', mena: '14162879W', name: 'KOUASSI Amenan', class: '2nde C', gender: 'F', status: 'affecte', parents: 'M. KOUASSI (Père)', contact: '0707123456' },
  { id: 2, matricule: '24-0015', mena: '25148596M', name: 'DIALLO Mamadou', class: '2nde C', gender: 'M', status: 'non-affecte', parents: 'Mme DIALLO (Mère)', contact: '0505987654' },
  { id: 3, matricule: '24-0022', mena: '18965423K', name: 'KONE Awa', class: '2nde C', gender: 'F', status: 'affecte', parents: 'M. KONE (Père)', contact: '0102030405' },
  { id: 4, matricule: '24-0045', mena: '12345678L', name: 'YAO Kouadio', class: '2nde C', gender: 'M', status: 'non-affecte', parents: 'Tuteur Légal', contact: '0747474747' },
  { id: 5, matricule: '24-0089', mena: '87654321P', name: 'BAH Mariam', class: '3ème A', gender: 'F', status: 'affecte', parents: 'M. BAH (Père)', contact: '0101010101' },
];

export const StudentsModule: React.FC<StudentsModuleProps> = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState<'list' | 'create' | 'import'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [importStep, setImportStep] = useState(1); // 1: Upload, 2: Mapping/Validation, 3: Success

  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors";
  const inputClass = `w-full px-4 py-2 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${isDarkMode ? 'border-slate-700' : 'border-slate-300'}`;
  const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5";

  // --- SUB-VIEWS ---

  const renderStudentList = () => (
    <div className="space-y-6 animate-fade-in">
      {/* Filters Bar */}
      <div className={`${cardClass} p-4 flex flex-col md:flex-row gap-4 justify-between items-center`}>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher par nom, matricule..." 
              className={`${inputClass} pl-10`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
            <Filter size={20} />
          </button>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto no-scrollbar">
          <select className={`${inputClass} w-auto min-w-[140px]`}>
            <option value="">Toutes les classes</option>
            <option value="2nde C">2nde C</option>
            <option value="3ème A">3ème A</option>
          </select>
          <select className={`${inputClass} w-auto min-w-[140px]`}>
            <option value="">Tous les statuts</option>
            <option value="affecte">Affectés État</option>
            <option value="non-affecte">Non-Affectés</option>
          </select>
        </div>
      </div>

      {/* Data Grid */}
      <div className={cardClass}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-xs uppercase text-slate-500 dark:text-slate-400">
                <th className="p-4 font-semibold">Identité Élève</th>
                <th className="p-4 font-semibold">Matricules</th>
                <th className="p-4 font-semibold">Classe</th>
                <th className="p-4 font-semibold">Statut</th>
                <th className="p-4 font-semibold">Parents / Tuteurs</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {STUDENTS.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((student) => (
                <tr key={student.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{student.name}</div>
                        <div className="text-xs text-slate-500">{student.gender === 'M' ? 'Garçon' : 'Fille'}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="text-xs flex items-center gap-2">
                        <span className="text-slate-400 w-12">Interne:</span>
                        <span className="font-mono font-medium text-slate-700 dark:text-slate-300">{student.matricule}</span>
                      </div>
                      <div className="text-xs flex items-center gap-2">
                        <span className="text-slate-400 w-12">MENA:</span>
                        <span className="font-mono font-medium text-slate-700 dark:text-slate-300">{student.mena}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                      {student.class}
                    </span>
                  </td>
                  <td className="p-4">
                    {student.status === 'affecte' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        <CheckCircle2 size={12} /> Affecté État
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Non-Affecté
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-medium text-slate-900 dark:text-white">{student.parents}</div>
                    <div className="text-xs text-slate-500">{student.contact}</div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-brand-primary hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <FileText size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-brand-primary hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
          <span>Affichage de 1-5 sur 1240 élèves</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-700">Précédent</button>
            <button className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-700">Suivant</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSmartImport = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Steps Indicator */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-4">
           <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${importStep >= 1 ? 'bg-brand-primary text-white' : 'bg-slate-200 text-slate-500'}`}>1</div>
           <div className={`h-1 w-16 rounded-full transition-colors ${importStep >= 2 ? 'bg-brand-primary' : 'bg-slate-200'}`}></div>
           <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${importStep >= 2 ? 'bg-brand-primary text-white' : 'bg-slate-200 text-slate-500'}`}>2</div>
           <div className={`h-1 w-16 rounded-full transition-colors ${importStep >= 3 ? 'bg-brand-primary' : 'bg-slate-200'}`}></div>
           <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${importStep >= 3 ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-500'}`}>3</div>
        </div>
      </div>

      <div className={cardClass + " p-8"}>
        {importStep === 1 && (
          <div className="text-center space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Chargement du Fichier</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Utilisez le modèle Excel officiel. Le système détectera automatiquement les colonnes et les doublons.
            </p>
            
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-10 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
              <Upload className="mx-auto text-brand-primary mb-4" size={48} />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Glissez-déposez votre fichier ici, ou cliquez pour parcourir
              </p>
              <p className="text-xs text-slate-500 mt-2">.XLSX ou .CSV (Max 5Mo)</p>
            </div>

            <div className="flex justify-center gap-4 text-sm">
              <button className="flex items-center gap-2 text-brand-primary hover:underline">
                <Download size={16} /> Télécharger le modèle vide
              </button>
            </div>

            <button 
              onClick={() => setImportStep(2)}
              className="px-8 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30"
            >
              Analyser le fichier
            </button>
          </div>
        )}

        {importStep === 2 && (
          <div className="space-y-6">
             <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Validation des Données</h3>
                <span className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-lg font-bold">3 Anomalies détectées</span>
             </div>

             <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-900/50">
                    <tr>
                      <th className="p-3 text-slate-500 font-semibold">Ligne</th>
                      <th className="p-3 text-slate-500 font-semibold">Matricule</th>
                      <th className="p-3 text-slate-500 font-semibold">Nom & Prénoms</th>
                      <th className="p-3 text-slate-500 font-semibold">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    <tr className="bg-white dark:bg-slate-800">
                      <td className="p-3">1</td>
                      <td className="p-3 font-mono">24-0012</td>
                      <td className="p-3">KOUASSI Amenan</td>
                      <td className="p-3 text-green-500 flex items-center gap-1"><CheckCircle2 size={14} /> OK</td>
                    </tr>
                    <tr className="bg-red-50 dark:bg-red-900/20">
                      <td className="p-3 text-red-600">2</td>
                      <td className="p-3 font-mono">24-0015</td>
                      <td className="p-3">DIALLO Mamadou</td>
                      <td className="p-3 text-red-500 flex items-center gap-1"><AlertTriangle size={14} /> Doublon Matricule</td>
                    </tr>
                     <tr className="bg-white dark:bg-slate-800">
                      <td className="p-3">3</td>
                      <td className="p-3 font-mono">24-0022</td>
                      <td className="p-3">KONE Awa</td>
                      <td className="p-3 text-green-500 flex items-center gap-1"><CheckCircle2 size={14} /> OK</td>
                    </tr>
                  </tbody>
                </table>
             </div>

             <div className="flex justify-end gap-3 mt-6">
                <button 
                  onClick={() => setImportStep(1)}
                  className="px-6 py-2 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  Annuler
                </button>
                <button 
                   onClick={() => setImportStep(3)}
                   className="px-6 py-2 bg-brand-primary text-white font-bold rounded-lg hover:bg-blue-600 shadow-lg"
                >
                  Importer les lignes valides (2)
                </button>
             </div>
          </div>
        )}

        {importStep === 3 && (
          <div className="text-center py-8">
             <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} />
             </div>
             <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Importation Terminée !</h3>
             <p className="text-slate-500 dark:text-slate-400 mb-8">
               2 élèves ont été ajoutés avec succès à la base de données.<br/>
               Les doublons ont été ignorés.
             </p>
             <button 
               onClick={() => { setImportStep(1); setActiveTab('list'); }}
               className="px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-lg"
             >
               Voir la liste des élèves
             </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderSingleForm = () => (
    <div className="max-w-4xl mx-auto animate-fade-in">
       <div className={cardClass + " p-8"}>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <UserPlus className="text-brand-primary" />
            Nouvelle Inscription
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Photo */}
             <div className="md:col-span-2 flex justify-center mb-4">
                <div className="w-32 h-32 bg-slate-100 dark:bg-slate-700 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-500 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:border-brand-primary hover:text-brand-primary transition-colors">
                   <Upload size={24} />
                   <span className="text-xs mt-1">Photo</span>
                </div>
             </div>

             {/* Identité */}
             <div className="md:col-span-2">
               <h3 className="text-sm font-bold text-slate-500 uppercase border-b border-slate-100 dark:border-slate-700 pb-2 mb-4">État Civil</h3>
             </div>
             <div>
               <label className={labelClass}>Nom</label>
               <input type="text" className={inputClass} placeholder="ex: KOUASSI" />
             </div>
             <div>
               <label className={labelClass}>Prénoms</label>
               <input type="text" className={inputClass} placeholder="ex: Amenan Sarah" />
             </div>
             <div>
               <label className={labelClass}>Date de Naissance</label>
               <input type="date" className={inputClass} />
             </div>
             <div>
               <label className={labelClass}>Lieu de Naissance</label>
               <input type="text" className={inputClass} placeholder="ex: Abidjan, Cocody" />
             </div>
             <div>
               <label className={labelClass}>Genre</label>
               <select className={inputClass}>
                  <option>Masculin</option>
                  <option>Féminin</option>
               </select>
             </div>

             {/* Scolarité */}
             <div className="md:col-span-2 mt-4">
               <h3 className="text-sm font-bold text-slate-500 uppercase border-b border-slate-100 dark:border-slate-700 pb-2 mb-4">Dossier Scolaire</h3>
             </div>
             <div>
               <label className={labelClass}>Matricule MENA (National)</label>
               <input type="text" className={inputClass} placeholder="ex: 14162879W" />
             </div>
             <div>
               <label className={labelClass}>Classe Affectée</label>
               <select className={inputClass}>
                  <option>2nde C</option>
                  <option>2nde A</option>
                  <option>3ème</option>
               </select>
             </div>
             <div className="md:col-span-2">
                <label className="flex items-center gap-3 p-4 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50">
                   <input type="checkbox" className="w-5 h-5 text-brand-primary rounded focus:ring-brand-primary" />
                   <div>
                      <span className="block font-medium text-slate-900 dark:text-white">Élève Affecté de l'État</span>
                      <span className="block text-xs text-slate-500">Cochez cette case si la scolarité est subventionnée par l'État.</span>
                   </div>
                </label>
             </div>

             {/* Parents */}
             <div className="md:col-span-2 mt-4">
               <h3 className="text-sm font-bold text-slate-500 uppercase border-b border-slate-100 dark:border-slate-700 pb-2 mb-4">Responsable Légal</h3>
             </div>
             <div>
               <label className={labelClass}>Nom & Prénoms Tuteur</label>
               <input type="text" className={inputClass} />
             </div>
             <div>
               <label className={labelClass}>Téléphone (Mobile Money)</label>
               <input type="tel" className={inputClass} placeholder="ex: 07 07 ..." />
             </div>
          </div>

          <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
             <button 
               onClick={() => setActiveTab('list')}
               className="px-6 py-2.5 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700"
             >
               Annuler
             </button>
             <button className="px-6 py-2.5 bg-brand-primary text-white font-bold rounded-xl hover:bg-blue-600 shadow-lg shadow-blue-500/30">
               Enregistrer l'élève
             </button>
          </div>
       </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="text-brand-primary" />
            Élèves & Inscriptions
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Gestion du fichier central et des matricules.</p>
        </div>
        <div className="flex gap-2 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          <button 
            onClick={() => setActiveTab('list')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'list' 
              ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Liste
          </button>
          <button 
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'create' 
              ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Inscription
          </button>
          <button 
            onClick={() => setActiveTab('import')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'import' 
              ? 'bg-brand-primary text-white shadow-sm' 
              : 'text-brand-primary hover:bg-blue-50 dark:hover:bg-blue-900/20'
            }`}
          >
            <FileSpreadsheet size={16} /> Smart Import
          </button>
        </div>
      </div>

      {activeTab === 'list' && renderStudentList()}
      {activeTab === 'create' && renderSingleForm()}
      {activeTab === 'import' && renderSmartImport()}

    </div>
  );
};
