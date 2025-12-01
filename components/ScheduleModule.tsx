
import React, { useState, useEffect } from 'react';
import { 
  Calendar, Users, User as UserIcon, Clock, Printer, Plus, 
  MoreHorizontal, AlertTriangle, RefreshCw, Filter, MapPin
} from 'lucide-react';
import { User, UserRole } from '../types';

interface ScheduleModuleProps {
  user: User;
  isDarkMode: boolean;
}

// Mock Data
const TIME_SLOTS = [
  '07:00 - 08:00', '08:00 - 09:00', '09:00 - 10:00', '10:00 - 10:15 (Pause)',
  '10:15 - 11:15', '11:15 - 12:15', '12:15 - 14:00 (Déj)',
  '14:00 - 15:00', '15:00 - 16:00', '16:00 - 17:00', '17:00 - 18:00'
];

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

// Sample Schedule for "2nde C"
const SCHEDULE_DATA = [
  { id: 1, day: 'Lundi', start: '07:00', duration: 2, subject: 'Mathématiques', teacher: 'M. KOUASSI', room: 'Salle 12', color: 'blue', type: 'course' },
  { id: 2, day: 'Lundi', start: '09:00', duration: 1, subject: 'Anglais', teacher: 'Mme TOURE', room: 'Salle 12', color: 'purple', type: 'course' },
  { id: 3, day: 'Lundi', start: '10:15', duration: 2, subject: 'Physique-Chimie', teacher: 'M. TRAORE', room: 'Labo 2', color: 'green', type: 'course' },
  { id: 4, day: 'Mardi', start: '08:00', duration: 2, subject: 'Français', teacher: 'Mme YEO', room: 'Salle 12', color: 'pink', type: 'course' },
  { id: 5, day: 'Mardi', start: '10:15', duration: 1, subject: 'EPS', teacher: 'M. KONE', room: 'Terrain B', color: 'orange', type: 'course' },
  // Substitution Example
  { id: 6, day: 'Mercredi', start: '08:00', duration: 2, subject: 'Mathématiques', teacher: 'M. ZORRO (Remplaçant)', room: 'Salle 12', color: 'blue', type: 'substitution', originalTeacher: 'M. KOUASSI' },
  { id: 7, day: 'Jeudi', start: '14:00', duration: 2, subject: 'SVT', teacher: 'M. CISSE', room: 'Salle 12', color: 'teal', type: 'course' },
];

export const ScheduleModule: React.FC<ScheduleModuleProps> = ({ user, isDarkMode }) => {
  const isTeacherRole = user.role === UserRole.ENSEIGNANT;
  const isReadOnly = isTeacherRole || user.role === UserRole.PARENT;

  // Default to Teacher View if user is a teacher
  const [viewMode, setViewMode] = useState<'class' | 'teacher'>(isTeacherRole ? 'teacher' : 'class');
  const [selectedEntity, setSelectedEntity] = useState(isTeacherRole ? 'Mme. Touré Aminata' : '2nde C');
  const [isSubMode, setIsSubMode] = useState(false);

  useEffect(() => {
    // If user is teacher, force them to their own view initially
    if (isTeacherRole) {
      setViewMode('teacher');
      setSelectedEntity(user.name);
    }
  }, [user, isTeacherRole]);

  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors";
  const inputClass = `px-4 py-2 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${isDarkMode ? 'border-slate-700' : 'border-slate-300'}`;

  // Helper to place items in grid
  const getCourseStyle = (start: string, duration: number) => {
    const startIndex = TIME_SLOTS.findIndex(t => t.startsWith(start));
    if (startIndex === -1) return {};
    
    // Adjust for breaks
    let rowStart = startIndex + 2; // +2 for header offset
    
    return {
      gridRowStart: rowStart,
      gridRowEnd: `span ${duration}`,
    };
  };

  const getDayColumn = (day: string) => {
    return DAYS.indexOf(day) + 2; // +2 for time column offset
  };

  const handleEventClick = (event: any) => {
    if (isReadOnly) return;
    alert(`Modifier le cours : ${event.subject}`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="text-brand-primary" />
            Emploi du Temps
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            {isTeacherRole ? 'Votre planning de cours hebdomadaire.' : 'Planification des cours et gestion des substitutions.'}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
           <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-1">
              <button 
                onClick={() => setViewMode('class')}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  viewMode === 'class' 
                  ? 'bg-brand-primary text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                }`}
              >
                <Users size={16} /> Par Classe
              </button>
              <button 
                onClick={() => setViewMode('teacher')}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  viewMode === 'teacher' 
                  ? 'bg-brand-primary text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                }`}
              >
                <UserIcon size={16} /> Par Prof
              </button>
           </div>
           
           <select 
             value={selectedEntity}
             onChange={(e) => setSelectedEntity(e.target.value)}
             className={`${inputClass} font-bold`}
           >
             {viewMode === 'class' ? (
               <>
                 <option>2nde C</option>
                 <option>2nde A</option>
                 <option>3ème A</option>
               </>
             ) : (
               <>
                 <option>{isTeacherRole ? user.name : 'M. KOUASSI'}</option>
                 <option>Mme TOURE</option>
                 {!isTeacherRole && <option>M. ZORRO</option>}
               </>
             )}
           </select>

           {!isReadOnly && (
             <button 
               onClick={() => setIsSubMode(!isSubMode)}
               className={`px-4 py-2 rounded-lg font-medium border transition-colors flex items-center gap-2 ${
                 isSubMode 
                 ? 'bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-900/40 dark:border-amber-700 dark:text-amber-200' 
                 : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
               }`}
             >
               <RefreshCw size={18} className={isSubMode ? "animate-spin-slow" : ""} />
               {isSubMode ? 'Mode Substitution' : 'Gérer Absences'}
             </button>
           )}
           
           <button className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:text-brand-primary">
             <Printer size={18} />
           </button>
        </div>
      </div>

      {isSubMode && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-amber-800 dark:text-amber-200">Mode Gestion des Substitutions Actif</h3>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              Cliquez sur un créneau pour déclarer une absence ou assigner un remplaçant. Les changements seront notifiés aux élèves et parents concernés.
            </p>
          </div>
        </div>
      )}

      {/* TIMETABLE GRID */}
      <div className={`${cardClass} overflow-hidden`}>
        <div className="overflow-x-auto">
          <div className="min-w-[800px] grid grid-cols-[100px_repeat(5,1fr)] bg-slate-200 dark:bg-slate-700 gap-px border border-slate-200 dark:border-slate-700">
            
            {/* Header Row */}
            <div className="bg-slate-50 dark:bg-slate-900 p-3 flex items-center justify-center font-bold text-slate-400 text-xs uppercase tracking-wider">
              Heure
            </div>
            {DAYS.map(day => (
              <div key={day} className="bg-slate-50 dark:bg-slate-900 p-3 text-center font-bold text-slate-700 dark:text-slate-200">
                {day}
              </div>
            ))}

            {/* Time Rows & Content */}
            {TIME_SLOTS.map((time, index) => {
               const isBreak = time.includes('Pause') || time.includes('Déj');
               return (
                 <React.Fragment key={index}>
                   {/* Time Label */}
                   <div className={`p-2 text-xs font-mono text-center flex items-center justify-center border-r border-slate-100 dark:border-slate-800 ${
                     isBreak ? 'bg-slate-100 dark:bg-slate-800 font-bold text-slate-500' : 'bg-white dark:bg-slate-800/50 text-slate-500 dark:text-slate-400'
                   }`}>
                     {time.split(' ')[0]}
                   </div>
                   
                   {/* Empty Grid Cells for Days */}
                   {DAYS.map((day, dIndex) => (
                     <div 
                       key={`${day}-${index}`} 
                       className={`relative group ${
                         isBreak ? 'bg-slate-100 dark:bg-slate-800' : 'bg-white dark:bg-slate-800/50'
                       } hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors`}
                     >
                       {/* Add Button on Hover - Only for Admin */}
                       {!isBreak && !isReadOnly && (
                         <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-brand-primary hover:scale-110 transition-all">
                             <Plus size={16} />
                           </div>
                         </button>
                       )}
                     </div>
                   ))}
                 </React.Fragment>
               );
            })}

            {/* Render Events (Overlay) */}
            {SCHEDULE_DATA.map((event) => {
               // Calculate Grid Position based on Mock Data
               const col = getDayColumn(event.day);
               const row = TIME_SLOTS.findIndex(t => t.startsWith(event.start)) + 2; // +2 for Header
               
               // Color Mapping
               const colorStyles = {
                 blue: 'bg-blue-100 border-blue-200 text-blue-800 dark:bg-blue-900/40 dark:border-blue-800 dark:text-blue-100',
                 green: 'bg-green-100 border-green-200 text-green-800 dark:bg-green-900/40 dark:border-green-800 dark:text-green-100',
                 purple: 'bg-purple-100 border-purple-200 text-purple-800 dark:bg-purple-900/40 dark:border-purple-800 dark:text-purple-100',
                 orange: 'bg-orange-100 border-orange-200 text-orange-800 dark:bg-orange-900/40 dark:border-orange-800 dark:text-orange-100',
                 pink: 'bg-pink-100 border-pink-200 text-pink-800 dark:bg-pink-900/40 dark:border-pink-800 dark:text-pink-100',
                 teal: 'bg-teal-100 border-teal-200 text-teal-800 dark:bg-teal-900/40 dark:border-teal-800 dark:text-teal-100',
               };
               
               const style = colorStyles[event.color as keyof typeof colorStyles];

               return (
                 <div
                   key={event.id}
                   style={{
                     gridColumn: col,
                     gridRow: `${row} / span ${event.duration}`,
                   }}
                   className={`m-1 p-2 rounded-lg border-l-4 text-xs flex flex-col justify-between shadow-sm cursor-pointer hover:brightness-95 transition-all relative z-10 ${style} ${
                     event.type === 'substitution' ? 'ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-800' : ''
                   } ${isReadOnly ? 'cursor-default' : 'cursor-pointer'}`}
                   onClick={() => handleEventClick(event)}
                 >
                    {event.type === 'substitution' && (
                      <div className="absolute -top-2 -right-2 bg-amber-500 text-white p-1 rounded-full shadow-md z-20">
                        <RefreshCw size={10} />
                      </div>
                    )}

                    <div className="font-bold flex justify-between">
                      {event.subject}
                      <span className="opacity-70">{event.start}</span>
                    </div>
                    
                    <div className="space-y-0.5 mt-1">
                       <div className="flex items-center gap-1 opacity-90">
                          <UserIcon size={10} />
                          <span className={event.type === 'substitution' ? 'font-bold underline decoration-amber-500' : ''}>
                             {event.teacher}
                          </span>
                       </div>
                       <div className="flex items-center gap-1 opacity-75">
                          <MapPin size={10} />
                          {event.room}
                       </div>
                    </div>
                 </div>
               );
            })}

          </div>
        </div>
      </div>
      
      {!isReadOnly && (
        <div className="text-center text-xs text-slate-400">
          Astuce : Cliquez sur une case vide pour ajouter un cours, ou sur un cours existant pour le modifier ou gérer une substitution.
        </div>
      )}
    </div>
  );
};
