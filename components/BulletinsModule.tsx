
import React, { useState } from 'react';
import { 
  FileText, Calculator, Download, Eye, CheckCircle2, 
  AlertTriangle, Lock, Printer, Search, ChevronDown, 
  Award, TrendingUp, TrendingDown, RefreshCw, Send
} from 'lucide-react';

interface BulletinsModuleProps {
  isDarkMode: boolean;
}

// Mock Data
const CLASSES_STATUS = [
  { id: '6A', name: '6ème A', gradesFilled: 100, averagesCalculated: true, pdfGenerated: true, status: 'validated', students: 48 },
  { id: '6B', name: '6ème B', gradesFilled: 92, averagesCalculated: false, pdfGenerated: false, status: 'draft', students: 52 },
  { id: '3A', name: '3ème A', gradesFilled: 100, averagesCalculated: true, pdfGenerated: true, status: 'published', students: 60 },
  { id: '2C', name: '2nde C', gradesFilled: 45, averagesCalculated: false, pdfGenerated: false, status: 'locked', students: 58 },
  { id: 'TD', name: 'Terminale D', gradesFilled: 88, averagesCalculated: true, pdfGenerated: false, status: 'draft', students: 45 },
];

const STUDENTS_COUNCIL = [
  { id: 1, name: 'KOUASSI Amenan', avg: 16.5, rank: 1, conduct: 18, decision: 'Tableau d\'Honneur', prevAvg: 15.2 },
  { id: 2, name: 'DIALLO Mamadou', avg: 14.2, rank: 5, conduct: 15, decision: 'Encouragements', prevAvg: 14.0 },
  { id: 3, name: 'YAO Kouadio', avg: 12.8, rank: 12, conduct: 16, decision: 'Passage', prevAvg: 11.5 },
  { id: 4, name: 'KONE Awa', avg: 9.8, rank: 25, conduct: 14, decision: 'Avertissement Travail', prevAvg: 10.2 },
  { id: 5, name: 'BAH Mariam', avg: 8.5, rank: 32, conduct: 12, decision: 'Blâme', prevAvg: 9.0 },
  { id: 6, name: 'TRAORE Ismael', avg: 7.2, rank: 45, conduct: 10, decision: 'Exclusion Temporaire', prevAvg: 8.5 },
];

export const BulletinsModule: React.FC<BulletinsModuleProps> = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState<'generation' | 'council'>('generation');
  const [selectedPeriod, setSelectedPeriod] = useState('Trimestre 2');
  const [processingClass, setProcessingClass] = useState<string | null>(null);

  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors";
  const inputClass = `px-4 py-2 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${isDarkMode ? 'border-slate-700' : 'border-slate-300'}`;
  
  const handleCalculate = (classId: string) => {
    setProcessingClass(classId);
    setTimeout(() => setProcessingClass(null), 2000); // Simulate async process
  };

  const renderGenerationPanel = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Global Stats */}
        <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800 flex flex-col justify-center">
           <h3 className="text-sm font-bold text-blue-800 dark:text-blue-300 uppercase mb-2">Progression Globale</h3>
           <div className="flex items-end gap-2">
             <span className="text-3xl font-bold text-slate-900 dark:text-white">65%</span>
             <span className="text-sm text-slate-500 mb-1">des bulletins générés</span>
           </div>
           <div className="w-full bg-blue-200 dark:bg-blue-900 rounded-full h-2 mt-3">
             <div className="bg-brand-primary h-2 rounded-full" style={{ width: '65%' }}></div>
           </div>
        </div>
        
        <div className="p-6 bg-orange-50 dark:bg-orange-900/20 rounded-2xl border border-orange-100 dark:border-orange-800 flex flex-col justify-center">
           <h3 className="text-sm font-bold text-orange-800 dark:text-orange-300 uppercase mb-2">Saisie des Notes</h3>
           <div className="flex items-end gap-2">
             <span className="text-3xl font-bold text-slate-900 dark:text-white">12</span>
             <span className="text-sm text-slate-500 mb-1">classes en retard</span>
           </div>
           <button className="mt-3 text-sm text-orange-700 dark:text-orange-400 font-medium hover:underline flex items-center gap-1">
             Relancer les enseignants <Send size={14} />
           </button>
        </div>

        <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-2xl border border-purple-100 dark:border-purple-800 flex flex-col justify-center">
           <h3 className="text-sm font-bold text-purple-800 dark:text-purple-300 uppercase mb-2">Signature Numérique</h3>
           <div className="flex items-end gap-2">
             <span className="text-3xl font-bold text-slate-900 dark:text-white">Active</span>
             <CheckCircle2 size={24} className="text-purple-600 mb-1" />
           </div>
           <p className="text-xs text-slate-500 mt-2">La signature du Directeur sera apposée sur les bulletins validés.</p>
        </div>
      </div>

      <div className={cardClass}>
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">État d'avancement par classe</h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600">
               <Printer size={16} /> Impression de masse
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase text-slate-500 dark:text-slate-400">
                <th className="p-4 font-semibold">Classe</th>
                <th className="p-4 font-semibold w-48">Saisie des Notes</th>
                <th className="p-4 font-semibold text-center">Moyennes</th>
                <th className="p-4 font-semibold text-center">PDF</th>
                <th className="p-4 font-semibold text-center">Statut</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {CLASSES_STATUS.map((cls) => (
                <tr key={cls.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-slate-900 dark:text-white">{cls.name}</div>
                    <div className="text-xs text-slate-500">{cls.students} élèves</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{cls.gradesFilled}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${cls.gradesFilled === 100 ? 'bg-green-500' : cls.gradesFilled < 50 ? 'bg-red-500' : 'bg-orange-500'}`} 
                        style={{ width: `${cls.gradesFilled}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                     {processingClass === cls.id ? (
                        <RefreshCw size={18} className="animate-spin text-brand-primary mx-auto" />
                     ) : cls.averagesCalculated ? (
                        <CheckCircle2 size={18} className="text-green-500 mx-auto" />
                     ) : (
                        <span className="text-slate-300">-</span>
                     )}
                  </td>
                  <td className="p-4 text-center">
                     {cls.pdfGenerated ? (
                        <FileText size={18} className="text-brand-primary mx-auto" />
                     ) : (
                        <span className="text-slate-300">-</span>
                     )}
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      cls.status === 'published' ? 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800' :
                      cls.status === 'validated' ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800' :
                      cls.status === 'locked' ? 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800' :
                      'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600'
                    }`}>
                      {cls.status === 'published' ? 'Publié' : cls.status === 'validated' ? 'Validé' : cls.status === 'locked' ? 'Verrouillé' : 'Brouillon'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      {!cls.averagesCalculated && (
                        <button 
                          onClick={() => handleCalculate(cls.id)}
                          className="p-2 text-slate-500 hover:text-brand-primary bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" 
                          title="Calculer les Moyennes"
                        >
                          <Calculator size={18} />
                        </button>
                      )}
                      {cls.averagesCalculated && !cls.pdfGenerated && (
                        <button className="p-2 text-slate-500 hover:text-purple-600 bg-slate-100 dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors" title="Générer les PDF">
                          <FileText size={18} />
                        </button>
                      )}
                      {cls.pdfGenerated && (
                        <button className="p-2 text-slate-500 hover:text-green-600 bg-slate-100 dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors" title="Télécharger">
                          <Download size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderCouncilPanel = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
           <select className={`${inputClass} font-bold text-lg min-w-[200px]`}>
             <option>6ème A</option>
             <option>3ème A</option>
             <option>2nde C</option>
           </select>
           <div className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-xs font-bold">
             Moyenne Classe: 12.4
           </div>
        </div>
        
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
             <Printer size={16} /> Imprimer Brochure
           </button>
           <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 shadow-lg shadow-green-500/30 flex items-center gap-2">
             <Lock size={16} /> Valider le Conseil
           </button>
        </div>
      </div>

      <div className={cardClass}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase text-slate-500 dark:text-slate-400">
                <th className="p-4 font-semibold w-16 text-center">Rang</th>
                <th className="p-4 font-semibold">Élève</th>
                <th className="p-4 font-semibold text-center">Moy. Gén.</th>
                <th className="p-4 font-semibold text-center">Évolution</th>
                <th className="p-4 font-semibold text-center">Conduite</th>
                <th className="p-4 font-semibold">Décision du Conseil</th>
                <th className="p-4 font-semibold">Appréciation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {STUDENTS_COUNCIL.map((student) => (
                <tr key={student.id} className={`group transition-colors ${
                  student.avg < 10 ? 'bg-red-50/50 dark:bg-red-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'
                }`}>
                  <td className="p-4 text-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mx-auto ${
                      student.rank <= 3 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}>
                      {student.rank}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-slate-900 dark:text-white">
                    {student.name}
                  </td>
                  <td className="p-4 text-center">
                    <span className={`text-lg font-bold ${
                      student.avg >= 10 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {student.avg}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                     <div className="flex items-center justify-center gap-1 text-sm">
                       {student.avg > student.prevAvg ? (
                         <TrendingUp size={16} className="text-green-500" />
                       ) : student.avg < student.prevAvg ? (
                         <TrendingDown size={16} className="text-red-500" />
                       ) : (
                         <span className="text-slate-400">-</span>
                       )}
                       <span className="text-slate-500">
                         {(student.avg - student.prevAvg).toFixed(1)}
                       </span>
                     </div>
                  </td>
                  <td className="p-4 text-center text-sm font-medium text-slate-700 dark:text-slate-300">
                    {student.conduct}/20
                  </td>
                  <td className="p-4">
                    <select 
                      defaultValue={student.decision}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-brand-primary"
                    >
                      <option>Tableau d'Honneur</option>
                      <option>Encouragements</option>
                      <option>Félicitations</option>
                      <option>Passage</option>
                      <option>Redoublement</option>
                      <option>Avertissement Travail</option>
                      <option>Blâme</option>
                      <option>Exclusion</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <input 
                      type="text" 
                      placeholder="Saisir une appréciation..." 
                      className="w-full bg-transparent border-b border-dashed border-slate-300 dark:border-slate-600 focus:border-brand-primary outline-none text-sm py-1 placeholder-slate-400"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
            <Award className="text-brand-primary" />
            Bulletins & Conseils
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Génération des résultats et tenue des conseils de classe.</p>
        </div>
        
        {/* Period Selector */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-500">Période :</span>
          <div className="relative">
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className={`${inputClass} font-bold pr-10 appearance-none cursor-pointer`}
            >
              <option>Trimestre 1</option>
              <option>Trimestre 2</option>
              <option>Trimestre 3</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-3 text-slate-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('generation')}
          className={`
            flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
            ${activeTab === 'generation' 
              ? 'border-brand-primary text-brand-primary' 
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }
          `}
        >
          <Calculator size={18} />
          Centre de Calcul & PDF
        </button>
        <button
          onClick={() => setActiveTab('council')}
          className={`
            flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
            ${activeTab === 'council' 
              ? 'border-brand-primary text-brand-primary' 
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }
          `}
        >
          <Eye size={18} />
          Conseil de Classe (Brochure)
        </button>
      </div>

      {activeTab === 'generation' ? renderGenerationPanel() : renderCouncilPanel()}

    </div>
  );
};
