import React, { useState } from 'react';
import { 
  UserCheck, AlertCircle, Printer, Search, Filter, 
  Check, X, Clock, FileText, ChevronDown, Plus, Download, QrCode
} from 'lucide-react';

interface VieScolaireProps {
  view: 'attendance' | 'discipline' | 'id-cards';
  isDarkMode: boolean;
}

// Mock Data
const CLASSES = ['6ème A', '6ème B', '5ème A', '4ème C', '3ème A', '2nde C', '1ère D', 'Tle A'];
const STUDENTS = [
  { id: 1, name: 'KOUASSI Amenan', matricule: '24-0012', class: '2nde C', photo: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'DIALLO Mamadou', matricule: '24-0015', class: '2nde C', photo: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'KONE Awa', matricule: '24-0022', class: '2nde C', photo: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'YAO Kouadio', matricule: '24-0045', class: '2nde C', photo: 'https://i.pravatar.cc/150?u=4' },
  { id: 5, name: 'BAH Mariam', matricule: '24-0089', class: '2nde C', photo: 'https://i.pravatar.cc/150?u=5' },
];

const INCIDENTS = [
  { id: 1, student: 'KOUASSI Amenan', class: '2nde C', type: 'Retard', date: '12/03/2024', status: 'Traité', sanction: 'Avertissement Verbal' },
  { id: 2, student: 'YAO Kouadio', class: '2nde C', type: 'Bavardage', date: '12/03/2024', status: 'En attente', sanction: '2h de colle' },
  { id: 3, student: 'DIALLO Mamadou', class: '2nde C', type: 'Tenue', date: '11/03/2024', status: 'Traité', sanction: '-1 point Conduite' },
];

export const VieScolaire: React.FC<VieScolaireProps> = ({ view, isDarkMode }) => {
  const [selectedClass, setSelectedClass] = useState('2nde C');
  
  // Attendance State
  const [attendanceState, setAttendanceState] = useState<Record<number, 'present' | 'absent' | 'late'>>({
    1: 'present', 2: 'absent', 3: 'present', 4: 'late', 5: 'present'
  });

  const handleStatusChange = (id: number, status: 'present' | 'absent' | 'late') => {
    setAttendanceState(prev => ({ ...prev, [id]: status }));
  };

  // Styles
  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors";
  const inputClass = `px-4 py-2 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${isDarkMode ? 'border-slate-700' : 'border-slate-300'}`;
  const btnClass = "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2";

  // --- SUB-COMPONENTS ---

  const AttendanceView = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="text-brand-primary" />
            Gestion des Absences
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Appel numérique et régularisation.</p>
        </div>
        <div className="flex items-center gap-3">
           <select 
             value={selectedClass} 
             onChange={(e) => setSelectedClass(e.target.value)}
             className={inputClass}
           >
             {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
           </select>
           <button className="bg-brand-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium shadow-lg shadow-blue-500/30">
             Valider l'Appel
           </button>
        </div>
      </div>

      <div className={cardClass}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Élève</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-center">Statut</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Justification</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {STUDENTS.map((student) => {
                const status = attendanceState[student.id];
                return (
                  <tr key={student.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={student.photo} alt="" className="w-10 h-10 rounded-full object-cover border-2 border-slate-100 dark:border-slate-600" />
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{student.name}</p>
                          <p className="text-xs text-slate-500">{student.matricule}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg w-fit mx-auto">
                        <button 
                          onClick={() => handleStatusChange(student.id, 'present')}
                          className={`p-2 rounded-md transition-all ${status === 'present' ? 'bg-white dark:bg-slate-700 text-green-500 shadow-sm' : 'text-slate-400 hover:text-green-500'}`}
                          title="Présent"
                        >
                          <Check size={18} strokeWidth={3} />
                        </button>
                        <button 
                          onClick={() => handleStatusChange(student.id, 'absent')}
                          className={`p-2 rounded-md transition-all ${status === 'absent' ? 'bg-white dark:bg-slate-700 text-red-500 shadow-sm' : 'text-slate-400 hover:text-red-500'}`}
                          title="Absent"
                        >
                          <X size={18} strokeWidth={3} />
                        </button>
                        <button 
                          onClick={() => handleStatusChange(student.id, 'late')}
                          className={`p-2 rounded-md transition-all ${status === 'late' ? 'bg-white dark:bg-slate-700 text-orange-500 shadow-sm' : 'text-slate-400 hover:text-orange-500'}`}
                          title="Retard"
                        >
                          <Clock size={18} strokeWidth={3} />
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      {status === 'absent' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300">
                          Non Justifiée
                        </span>
                      )}
                      {status === 'late' && (
                        <span className="text-sm text-slate-500">Arrivé à 08h15</span>
                      )}
                      {status === 'present' && <span className="text-slate-300">-</span>}
                    </td>
                    <td className="p-4 text-right">
                       <button className="text-slate-400 hover:text-brand-primary p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                         <FileText size={18} />
                       </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const DisciplineView = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertCircle className="text-brand-primary" />
            Discipline & Sanctions
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Suivi des incidents et note de conduite.</p>
        </div>
        <button className="bg-brand-danger text-white px-4 py-2 rounded-lg font-medium shadow-lg shadow-red-500/30 flex items-center gap-2 hover:bg-red-600 transition-colors">
          <Plus size={18} />
          Nouvelle Sanction
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {/* Incident List */}
          <div className={cardClass}>
            <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <h3 className="font-semibold text-slate-800 dark:text-white">Derniers Incidents</h3>
              <div className="flex gap-2 text-sm text-slate-500">
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded cursor-pointer">Tout</span>
                <span className="px-2 py-1 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded cursor-pointer">En attente</span>
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
               {INCIDENTS.map(incident => (
                 <div key={incident.id} className="p-4 flex items-center justify-between group hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-full ${
                        incident.type === 'Retard' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400' :
                        incident.type === 'Bavardage' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        <AlertCircle size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{incident.student} <span className="text-slate-400 text-sm font-normal">• {incident.class}</span></p>
                        <p className="text-sm text-slate-500">{incident.type} • {incident.sanction}</p>
                      </div>
                   </div>
                   <div className="text-right">
                     <p className="text-xs text-slate-400">{incident.date}</p>
                     <span className={`text-xs font-medium ${incident.status === 'Traité' ? 'text-green-500' : 'text-amber-500'}`}>
                       {incident.status}
                     </span>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Quick Stats / Rules */}
        <div className="space-y-6">
           <div className={`${cardClass} p-6 bg-gradient-to-br from-slate-800 to-slate-900 text-white border-none`}>
              <h3 className="font-bold mb-4">Règles de Calcul</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex justify-between">
                  <span>Absence non justifiée</span>
                  <span className="text-red-400 font-bold">-0.5 pt</span>
                </li>
                <li className="flex justify-between">
                  <span>Retard (>15 min)</span>
                  <span className="text-orange-400 font-bold">-0.25 pt</span>
                </li>
                <li className="flex justify-between">
                  <span>Blâme Conseil</span>
                  <span className="text-red-400 font-bold">-2 pts</span>
                </li>
                <li className="flex justify-between">
                  <span>Exclusion (Jours)</span>
                  <span className="text-red-400 font-bold">-1 pt/j</span>
                </li>
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-700">
                <p className="text-xs text-slate-500 mb-1">Moyenne Conduite École</p>
                <div className="text-2xl font-bold text-white">16.4/20</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const IDCardsView = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Printer className="text-brand-primary" />
            Production Cartes Scolaires
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Génération PDF et impression par lots.</p>
        </div>
        <button className="bg-slate-900 dark:bg-white dark:text-slate-900 text-white px-4 py-2 rounded-lg font-medium shadow-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
          <Download size={18} />
          Télécharger le Lot (PDF)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         {STUDENTS.slice(0, 4).map(student => (
           <div key={student.id} className="aspect-[1.586] bg-white dark:bg-slate-200 rounded-xl overflow-hidden shadow-md border border-slate-200 relative group">
              {/* Card Design Mockup */}
              <div className="absolute inset-0 flex flex-col">
                {/* Header */}
                <div className="h-1/3 bg-brand-primary p-3 flex justify-between items-start">
                  <div className="text-white">
                    <div className="font-bold text-xs uppercase tracking-wider opacity-80">Année 2023-2024</div>
                    <div className="font-bold text-sm mt-1">Lycée Classique</div>
                  </div>
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-xs">LC</div>
                </div>
                {/* Body */}
                <div className="flex-1 p-3 flex gap-3 items-center">
                  <img src={student.photo} className="w-16 h-16 rounded-lg object-cover bg-slate-300" />
                  <div className="space-y-0.5">
                     <p className="font-bold text-slate-900 text-sm leading-tight">{student.name.split(' ')[0]}</p>
                     <p className="font-medium text-slate-600 text-xs">{student.name.split(' ').slice(1).join(' ')}</p>
                     <div className="flex gap-2 mt-1">
                        <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-mono">{student.matricule}</span>
                        <span className="text-[10px] bg-blue-50 px-1.5 py-0.5 rounded text-blue-600 font-bold">{student.class}</span>
                     </div>
                  </div>
                </div>
                {/* Footer/QR */}
                <div className="p-3 pt-0 flex justify-between items-end">
                  <div className="text-[9px] text-slate-400">Carte strictement personnelle.</div>
                  <QrCode size={32} className="text-slate-900" />
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[1px]">
                 <button className="p-2 bg-white rounded-full text-slate-900 hover:scale-110 transition-transform"><Printer size={20} /></button>
                 <button className="p-2 bg-white rounded-full text-slate-900 hover:scale-110 transition-transform"><Search size={20} /></button>
              </div>
           </div>
         ))}
         
         {/* Empty State / Upload Placeholder */}
         <div className="aspect-[1.586] border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer">
            <Plus size={32} />
            <span className="text-sm font-medium mt-2">Ajouter un élève</span>
         </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto pb-10">
       {view === 'attendance' && <AttendanceView />}
       {view === 'discipline' && <DisciplineView />}
       {view === 'id-cards' && <IDCardsView />}
    </div>
  );
};
