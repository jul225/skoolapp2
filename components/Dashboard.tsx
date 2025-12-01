
import React from 'react';
import { User, KPI } from '../types';
import { ROLE_KPIS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { MoreHorizontal, Clock, AlertTriangle, CheckCircle2, Server, Globe, Database, Activity, Briefcase, CalendarDays, BookOpen, Plus } from 'lucide-react';

interface DashboardProps {
  user: User;
  isDarkMode?: boolean;
}

// Mock Data for Charts
const dataRecouvrement = [
  { name: 'Sep', value: 40 },
  { name: 'Oct', value: 55 },
  { name: 'Nov', value: 65 },
  { name: 'Dec', value: 60 },
  { name: 'Jan', value: 75 },
  { name: 'Fev', value: 82 },
];

const dataNotes = [
  { subject: 'Maths', score: 12, full: 20 },
  { subject: 'Phys', score: 14, full: 20 },
  { subject: 'Fr', score: 16, full: 20 },
  { subject: 'Ang', score: 15, full: 20 },
  { subject: 'HG', score: 13, full: 20 },
];

const dataPlacement = [
  { sector: 'Info', value: 45 },
  { sector: 'Gestion', value: 30 },
  { sector: 'Compta', value: 20 },
  { sector: 'RH', value: 15 },
];

// Mock Data for Teachers
const TEACHER_CLASS_AVERAGES = [
  { name: '2nde C', avg: 12.5, color: '#3B82F6' },
  { name: '2nde A', avg: 10.8, color: '#F59E0B' },
  { name: '3ème A', avg: 14.2, color: '#10B981' },
  { name: 'Tle D', avg: 11.4, color: '#8B5CF6' },
];

const TEACHER_TODAY_SCHEDULE = [
  { id: 1, time: '08:00 - 10:00', class: '2nde C', subject: 'Mathématiques', room: 'Salle 12', status: 'done' },
  { id: 2, time: '10:15 - 11:15', class: '3ème A', subject: 'Mathématiques', room: 'Salle 04', status: 'current' },
  { id: 3, time: '14:00 - 16:00', class: 'Tle D', subject: 'Renforcement', room: 'Salle 12', status: 'upcoming' },
];

const KPICard: React.FC<{ kpi: KPI }> = ({ kpi }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all duration-200">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${kpi.color} bg-opacity-50`}>
        {React.cloneElement(kpi.icon as React.ReactElement<any>, { size: 24, className: 'text-slate-700 dark:text-slate-200' })}
      </div>
      {kpi.trend && (
        <span className={`text-xs font-semibold px-2 py-1 rounded-full bg-slate-50 dark:bg-slate-700 ${kpi.trendColor}`}>
          {kpi.trend}
        </span>
      )}
    </div>
    <div className="space-y-1">
      <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{kpi.label}</h3>
      <p className="text-2xl font-bold text-slate-800 dark:text-white">{kpi.value}</p>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ user, isDarkMode = false }) => {
  const kpis = ROLE_KPIS[user.role] || [];
  const gridColor = isDarkMode ? "#334155" : "#f1f5f9"; // slate-700 vs slate-100
  const tooltipBg = isDarkMode ? "#1e293b" : "#ffffff";
  const tooltipText = isDarkMode ? "#e2e8f0" : "#1e293b";

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Bonjour, {user.name} 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            {user.role === 'SUPER_ADMIN' 
             ? 'Monitoring Global des Instances SkoolApp Cloud.' 
             : `Voici ce qui se passe aujourd'hui à ${user.schoolName}.`
            }
          </p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
             Télécharger Rapport
           </button>
           <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm shadow-blue-200 dark:shadow-none">
             Nouvelle Action
           </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <KPICard key={idx} kpi={kpi} />
        ))}
      </div>

      {/* Main Content Area - Role Dependent */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors duration-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              {user.role === 'SUPER_ADMIN' ? 'Croissance MRR (Revenu Récurrent)' :
               user.role === 'COMPTABLE' || user.role === 'DIRECTEUR' ? 'Évolution du Recouvrement' : 
               user.role === 'PARENT' ? 'Performance Académique' : 
               user.role === 'EDUCATEUR' ? 'Fréquence des Incidents' :
               user.role === 'SERFE' ? 'Répartition des Stages par Filière' :
               user.role === 'ENSEIGNANT' ? 'Moyennes par Classe' :
               'Activité Récente'}
            </h2>
            <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full text-slate-400">
              <MoreHorizontal size={20} />
            </button>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {user.role === 'PARENT' ? (
                 <BarChart data={dataNotes}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                    <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                    <Tooltip 
                      cursor={{ fill: isDarkMode ? '#334155' : '#f8fafc' }} 
                      contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, color: tooltipText }}
                    />
                    <Bar dataKey="score" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                 </BarChart>
              ) : user.role === 'SERFE' ? (
                 <BarChart data={dataPlacement}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                    <XAxis dataKey="sector" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                    <Tooltip contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, color: tooltipText }} />
                    <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={50} />
                 </BarChart>
              ) : user.role === 'ENSEIGNANT' ? (
                 <BarChart data={TEACHER_CLASS_AVERAGES}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                    <YAxis domain={[0, 20]} axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                    <Tooltip 
                      cursor={{ fill: isDarkMode ? '#334155' : '#f8fafc' }} 
                      contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, color: tooltipText }}
                    />
                    <Bar dataKey="avg" radius={[4, 4, 0, 0]} barSize={50}>
                      {TEACHER_CLASS_AVERAGES.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                 </BarChart>
              ) : (
                <AreaChart data={dataRecouvrement}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                  <Tooltip contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, color: tooltipText }} />
                  <Area type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Widgets */}
        <div className="space-y-6">
          
          {/* TEACHER SPECIFIC SIDEBAR: TODAY'S SCHEDULE */}
          {user.role === 'ENSEIGNANT' ? (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 h-full transition-colors duration-200 flex flex-col">
               <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                 <CalendarDays size={20} className="text-brand-primary" />
                 Planning du Jour
               </h3>
               <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                 {TEACHER_TODAY_SCHEDULE.map((slot) => (
                   <div key={slot.id} className="relative pl-4 border-l-2 border-slate-200 dark:border-slate-700">
                      <div className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-800 ${
                        slot.status === 'done' ? 'bg-green-500' : slot.status === 'current' ? 'bg-blue-500 animate-pulse' : 'bg-slate-300 dark:bg-slate-600'
                      }`}></div>
                      <div className={`p-3 rounded-xl border ${
                        slot.status === 'current' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-700'
                      }`}>
                         <p className="text-xs font-bold text-slate-500 mb-1">{slot.time}</p>
                         <p className="text-sm font-bold text-slate-800 dark:text-white">{slot.subject}</p>
                         <div className="flex justify-between items-center mt-2">
                            <span className="text-xs font-medium px-2 py-0.5 bg-white dark:bg-slate-700 rounded text-slate-600 dark:text-slate-300">{slot.class}</span>
                            <span className="text-xs text-slate-400">{slot.room}</span>
                         </div>
                      </div>
                   </div>
                 ))}
               </div>
               
               <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                  <button className="w-full py-2 flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    <BookOpen size={16} /> Cahier de textes
                  </button>
               </div>
            </div>
          ) : (
            // STANDARD SIDEBAR FOR OTHER ROLES
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 h-full transition-colors duration-200">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                {user.role === 'SUPER_ADMIN' ? 'Santé Système' : 'À faire'}
              </h3>
              <div className="space-y-4">
                
                {/* Conditional Content based on role */}
                {user.role === 'SUPER_ADMIN' && (
                  <>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-700">
                       <div className="flex items-center gap-3">
                          <Globe size={18} className="text-green-500" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">API Gateway</span>
                       </div>
                       <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">100% UP</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-700">
                       <div className="flex items-center gap-3">
                          <Database size={18} className="text-green-500" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Database (Primary)</span>
                       </div>
                       <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">4ms Latency</span>
                    </div>
                     <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-700">
                       <div className="flex items-center gap-3">
                          <Activity size={18} className="text-blue-500" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Worker Queue</span>
                       </div>
                       <span className="text-xs font-bold text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">Idle</span>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                       <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Derniers Déploiements</h4>
                       <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-400">CS</div>
                          <div>
                             <p className="text-xs font-bold text-slate-800 dark:text-white">Collège Sainte-Marie</p>
                             <p className="text-[10px] text-slate-500">Il y a 2h • Premium</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-xs font-bold text-pink-600 dark:text-pink-400">LP</div>
                          <div>
                             <p className="text-xs font-bold text-slate-800 dark:text-white">Lycée Professionnel Yop.</p>
                             <p className="text-[10px] text-slate-500">Hier • Standard</p>
                          </div>
                       </div>
                    </div>
                  </>
                )}

                {user.role === 'EDUCATEUR' && (
                  <>
                    <div className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30">
                      <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Conseils de Discipline</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">3 rapports à rédiger</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
                      <CheckCircle2 className="text-blue-500 shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Justificatifs d'absence</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">8 billets à valider</p>
                      </div>
                    </div>
                  </>
                )}

                {user.role === 'SERFE' && (
                  <>
                    <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
                      <Briefcase className="text-blue-500 shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Valider Convention</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">DIALLO Mamadou - Orange CI</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-900/30">
                      <CheckCircle2 className="text-purple-500 shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Evaluation Maître Stage</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">2 retours reçus via Magic Link</p>
                      </div>
                    </div>
                  </>
                )}

                {user.role === 'COMPTABLE' && (
                  <>
                     <div className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30">
                      <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Relance Impayés</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">150 SMS en attente d'envoi</p>
                      </div>
                    </div>
                     <div className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-100 dark:border-orange-900/30">
                      <Clock className="text-orange-500 shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Clôture de Caisse</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Vérification brouillard requise</p>
                      </div>
                    </div>
                  </>
                )}

                {user.role === 'PARENT' && (
                   <div className="p-4 bg-brand-primary bg-opacity-10 rounded-xl border border-blue-100 dark:border-blue-900/30 text-center">
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">Solde Cantine bas</p>
                      <button className="w-full py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600">
                        Recharger (Mobile Money)
                      </button>
                   </div>
                )}

                {(user.role === 'ADMIN_ECOLE' || user.role === 'DIRECTEUR') && (
                   <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm py-2 border-b border-slate-50 dark:border-slate-700">
                         <span className="text-slate-600 dark:text-slate-300">Requêtes Inscriptions</span>
                         <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full text-xs font-bold">12</span>
                      </div>
                      <div className="flex justify-between items-center text-sm py-2 border-b border-slate-50 dark:border-slate-700">
                         <span className="text-slate-600 dark:text-slate-300">Bulletins à Valider</span>
                         <span className="bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 px-2 py-0.5 rounded-full text-xs font-bold">580</span>
                      </div>
                   </div>
                )}

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
