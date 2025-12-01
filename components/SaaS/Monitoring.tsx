
import React, { useState } from 'react';
import { 
  Activity, Server, Database, AlertTriangle, Cpu, HardDrive, 
  MessageSquare, RefreshCw, Terminal, CheckCircle2, Wifi
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from 'recharts';

interface MonitoringProps {
  isDarkMode: boolean;
}

// Mock Data
const LATENCY_DATA = [
  { time: '10:00', latency: 45, requests: 1200 },
  { time: '10:05', latency: 48, requests: 1350 },
  { time: '10:10', latency: 150, requests: 2800 }, // Spike
  { time: '10:15', latency: 55, requests: 1600 },
  { time: '10:20', latency: 42, requests: 1100 },
  { time: '10:25', latency: 38, requests: 950 },
  { time: '10:30', latency: 40, requests: 1000 },
];

const SCHOOL_HEALTH = [
  { id: 1, name: 'Lycée Classique', status: 'healthy', latency: '42ms', dbSize: '1.2 GB', smsCredits: 15400 },
  { id: 2, name: 'Collège Les Oliviers', status: 'warning', latency: '128ms', dbSize: '450 MB', smsCredits: 250 }, // Low SMS
  { id: 3, name: 'Groupe Scolaire Fred', status: 'healthy', latency: '35ms', dbSize: '890 MB', smsCredits: 5000 },
  { id: 4, name: 'Inst. Tech. Bonoua', status: 'critical', latency: '450ms', dbSize: '2.1 GB', smsCredits: 0 }, // Critical
];

const SYSTEM_LOGS = [
  { id: 1, time: '10:32:15', level: 'INFO', msg: 'Worker #4 processed 150 PDF reports generated.' },
  { id: 2, time: '10:31:48', level: 'WARN', msg: 'High memory usage on Node-Main-02 (85%).' },
  { id: 3, time: '10:30:12', level: 'ERROR', msg: 'Tenant [sk-004] DB Connection timeout (Retrying...)' },
  { id: 4, time: '10:29:05', level: 'INFO', msg: 'Auto-scaling: New instance spawned.' },
];

export const Monitoring: React.FC<MonitoringProps> = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState('overview');
  
  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 transition-colors";
  const gridColor = isDarkMode ? "#334155" : "#e2e8f0";
  const tooltipBg = isDarkMode ? "#1e293b" : "#ffffff";

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="text-brand-primary" />
            Monitoring Technique
          </h1>
          <p className="text-slate-500 dark:text-slate-400">État de santé de l'infrastructure Cloud SkoolApp.</p>
        </div>
        <div className="flex items-center gap-3">
           <span className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs font-bold">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
             SYSTEM OPERATIONAL
           </span>
           <button className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:text-brand-primary transition-colors">
             <RefreshCw size={18} />
           </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={cardClass}>
           <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400">
             <Server size={18} />
             <span className="text-sm font-medium">Uptime (30j)</span>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">99.98%</div>
           <div className="text-xs text-green-500 mt-1">Target: 99.90%</div>
        </div>
        <div className={cardClass}>
           <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400">
             <Wifi size={18} />
             <span className="text-sm font-medium">Latence Moy.</span>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">42ms</div>
           <div className="text-xs text-green-500 mt-1">Excellent (&lt; 200ms)</div>
        </div>
        <div className={cardClass}>
           <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400">
             <Cpu size={18} />
             <span className="text-sm font-medium">Charge CPU</span>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">65%</div>
           <div className="text-xs text-blue-500 mt-1">Auto-scaling active</div>
        </div>
        <div className={cardClass}>
           <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400">
             <AlertTriangle size={18} />
             <span className="text-sm font-medium">Erreurs (5xx)</span>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">0.02%</div>
           <div className="text-xs text-slate-500 mt-1">Dernière: il y a 2h</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart */}
        <div className={`${cardClass} lg:col-span-2`}>
           <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Trafic & Latence (Temps Réel)</h3>
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={LATENCY_DATA}>
                  <defs>
                    <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#94a3b8' : '#64748b'}} />
                  <Tooltip contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, color: isDarkMode ? '#fff' : '#000' }} />
                  <Area yAxisId="left" type="monotone" dataKey="latency" name="Latence (ms)" stroke="#3B82F6" fillOpacity={1} fill="url(#colorLatency)" />
                  <Area yAxisId="right" type="monotone" dataKey="requests" name="Requêtes/min" stroke="#10B981" fillOpacity={1} fill="url(#colorReq)" />
                </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Live Logs */}
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700 shadow-sm flex flex-col h-[400px] lg:h-auto">
           <div className="flex items-center gap-2 mb-4 text-slate-400 border-b border-slate-800 pb-2">
             <Terminal size={18} />
             <span className="font-mono text-sm font-bold">Live Server Logs</span>
           </div>
           <div className="flex-1 overflow-y-auto font-mono text-xs space-y-3 pr-2">
              {SYSTEM_LOGS.map(log => (
                <div key={log.id} className="flex gap-2">
                  <span className="text-slate-500 shrink-0">[{log.time}]</span>
                  <span className={`font-bold shrink-0 w-12 ${
                    log.level === 'INFO' ? 'text-blue-400' : 
                    log.level === 'WARN' ? 'text-yellow-400' : 
                    'text-red-500'
                  }`}>{log.level}</span>
                  <span className="text-slate-300 break-all">{log.msg}</span>
                </div>
              ))}
              <div className="animate-pulse text-green-500">_</div>
           </div>
        </div>
      </div>

      {/* Tenants Health Table */}
      <div className={cardClass}>
         <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Database size={20} className="text-brand-primary" />
              État des Écoles (Tenants)
            </h3>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-lg font-bold">
                1 Critique
              </span>
              <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 rounded-lg font-bold">
                1 Warning
              </span>
            </div>
         </div>
         
         <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
             <thead>
               <tr className="border-b border-slate-100 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
                 <th className="p-3 font-semibold">École</th>
                 <th className="p-3 font-semibold">Statut</th>
                 <th className="p-3 font-semibold">Latence</th>
                 <th className="p-3 font-semibold">Stockage DB</th>
                 <th className="p-3 font-semibold">Crédits SMS (Wallet)</th>
                 <th className="p-3 font-semibold text-right">Action</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
               {SCHOOL_HEALTH.map((school) => (
                 <tr key={school.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                   <td className="p-3 font-medium text-slate-900 dark:text-white">{school.name}</td>
                   <td className="p-3">
                     {school.status === 'healthy' && <CheckCircle2 size={18} className="text-green-500" />}
                     {school.status === 'warning' && <AlertTriangle size={18} className="text-orange-500" />}
                     {school.status === 'critical' && <AlertTriangle size={18} className="text-red-500 animate-pulse" />}
                   </td>
                   <td className={`p-3 font-mono text-sm ${
                     parseInt(school.latency) > 200 ? 'text-red-500 font-bold' : 'text-slate-600 dark:text-slate-300'
                   }`}>
                     {school.latency}
                   </td>
                   <td className="p-3 text-sm text-slate-600 dark:text-slate-300">{school.dbSize}</td>
                   <td className="p-3">
                     <div className={`flex items-center gap-2 ${
                       school.smsCredits === 0 ? 'text-red-500 font-bold' : 
                       school.smsCredits < 500 ? 'text-orange-500 font-bold' : 
                       'text-slate-700 dark:text-slate-300'
                     }`}>
                       <MessageSquare size={16} />
                       {school.smsCredits.toLocaleString()}
                     </div>
                   </td>
                   <td className="p-3 text-right">
                     <button className="text-brand-primary text-sm font-medium hover:underline">
                       Diagnostiquer
                     </button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
      </div>

    </div>
  );
};
