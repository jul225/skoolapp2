import React, { useState } from 'react';
import { 
  CreditCard, Users, Activity, AlertTriangle, Search, Filter, 
  MoreHorizontal, Download, Power, CheckCircle2, XCircle, Shield, ArrowUpRight 
} from 'lucide-react';

interface SubscriptionsProps {
  isDarkMode: boolean;
}

// Mock Data for Schools/Tenants
const SCHOOLS = [
  { 
    id: 1, 
    name: 'Collège Catholique Père Monti', 
    plan: 'PREMIUM', 
    students: 1250, 
    pricePerStudent: 1200, 
    mrr: 1500000, 
    status: 'active', 
    lastPayment: '01/03/2024', 
    nextPayment: '01/04/2024',
    features: ['whatsapp', 'finance', 'mobile_money']
  },
  { 
    id: 2, 
    name: 'Groupe Scolaire Les Oliviers', 
    plan: 'STANDARD', 
    students: 450, 
    pricePerStudent: 800, 
    mrr: 360000, 
    status: 'overdue', 
    lastPayment: '01/01/2024', 
    nextPayment: '01/02/2024',
    features: ['mobile_money']
  },
  { 
    id: 3, 
    name: 'Lycée International Blaise Pascal', 
    plan: 'PREMIUM', 
    students: 2100, 
    pricePerStudent: 1200, 
    mrr: 2520000, 
    status: 'active', 
    lastPayment: '05/03/2024', 
    nextPayment: '05/04/2024',
    features: ['whatsapp', 'finance', 'mobile_money', 'api_access']
  },
  { 
    id: 4, 
    name: 'École Primaire Les Anges', 
    plan: 'STANDARD', 
    students: 180, 
    pricePerStudent: 800, 
    mrr: 144000, 
    status: 'suspended', 
    lastPayment: '01/11/2023', 
    nextPayment: '-',
    features: []
  },
  { 
    id: 5, 
    name: 'Institut Technique Bonoua', 
    plan: 'GOLD', 
    students: 850, 
    pricePerStudent: 1500, 
    mrr: 1275000, 
    status: 'active', 
    lastPayment: '28/02/2024', 
    nextPayment: '28/03/2024',
    features: ['whatsapp', 'finance', 'mobile_money', 'serfe']
  },
];

export const Subscriptions: React.FC<SubscriptionsProps> = ({ isDarkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors";
  const inputClass = `px-4 py-2 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${isDarkMode ? 'border-slate-700' : 'border-slate-300'}`;

  // Filter Logic
  const filteredSchools = SCHOOLS.filter(school => {
    const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || school.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalARR = SCHOOLS.reduce((acc, curr) => acc + (curr.status === 'active' ? curr.mrr * 10 : 0), 0); // Approx 10 months
  const totalStudents = SCHOOLS.reduce((acc, curr) => acc + curr.students, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="text-brand-primary" />
            Gestion des Abonnements SaaS
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Pilotage du revenu récurrent et des accès écoles.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
            <Download size={18} /> Export Loyer
          </button>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg font-medium hover:bg-blue-600 shadow-lg shadow-blue-500/30">
            + Provisioning École
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`${cardClass} p-6 border-l-4 border-l-brand-primary`}>
           <div className="flex justify-between items-start mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">ARR (Revenu Annuel)</span>
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-brand-primary"><Activity size={18} /></div>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">
             {(totalARR / 1000000).toFixed(1)}M <span className="text-sm font-normal text-slate-400">FCFA</span>
           </div>
           <div className="text-xs text-green-500 font-medium flex items-center mt-1">
             <ArrowUpRight size={14} /> +12% vs N-1
           </div>
        </div>
        
        <div className={`${cardClass} p-6 border-l-4 border-l-orange-500`}>
           <div className="flex justify-between items-start mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Impayés (Churn Risk)</span>
              <div className="p-2 bg-orange-50 dark:bg-orange-900/30 rounded-lg text-orange-500"><AlertTriangle size={18} /></div>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">
             360K <span className="text-sm font-normal text-slate-400">FCFA</span>
           </div>
           <div className="text-xs text-slate-500 mt-1">2 écoles en retard</div>
        </div>

        <div className={`${cardClass} p-6 border-l-4 border-l-green-500`}>
           <div className="flex justify-between items-start mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Élèves Actifs (Licences)</span>
              <div className="p-2 bg-green-50 dark:bg-green-900/30 rounded-lg text-green-500"><Users size={18} /></div>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">
             {totalStudents.toLocaleString()}
           </div>
           <div className="text-xs text-green-500 font-medium flex items-center mt-1">
             <ArrowUpRight size={14} /> +450 ce mois
           </div>
        </div>

        <div className={`${cardClass} p-6 border-l-4 border-l-purple-500`}>
           <div className="flex justify-between items-start mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Parc Clients</span>
              <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg text-purple-500"><Shield size={18} /></div>
           </div>
           <div className="text-2xl font-bold text-slate-900 dark:text-white">
             {SCHOOLS.length} <span className="text-sm font-normal text-slate-400">Écoles</span>
           </div>
           <div className="text-xs text-slate-500 mt-1">100% Taux de rétention</div>
        </div>
      </div>

      {/* Main List */}
      <div className={cardClass}>
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto no-scrollbar">
            {['all', 'active', 'overdue', 'suspended'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  filterStatus === status 
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
                }`}
              >
                {status === 'all' ? 'Tout' : status === 'overdue' ? 'En Retard' : status === 'suspended' ? 'Suspendu' : 'Actif'}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher une école..." 
              className={`${inputClass} pl-10 w-full`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
                <th className="p-4 font-semibold">École / Tenant</th>
                <th className="p-4 font-semibold">Offre (Plan)</th>
                <th className="p-4 font-semibold text-right">Licences (Élèves)</th>
                <th className="p-4 font-semibold text-right">MRR (Mensuel)</th>
                <th className="p-4 font-semibold text-center">Statut Paiement</th>
                <th className="p-4 font-semibold text-right">Kill Switch</th>
                <th className="p-4 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredSchools.map((school) => (
                <tr key={school.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-slate-900 dark:text-white">{school.name}</div>
                    <div className="text-xs text-slate-500">ID: SK-{school.id.toString().padStart(4, '0')} • Prochaine facture: {school.nextPayment}</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold border ${
                      school.plan === 'PREMIUM' ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800' :
                      school.plan === 'GOLD' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800' :
                      'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600'
                    }`}>
                      {school.plan}
                    </span>
                  </td>
                  <td className="p-4 text-right font-medium text-slate-700 dark:text-slate-300">
                    {school.students.toLocaleString()}
                  </td>
                  <td className="p-4 text-right font-mono text-slate-900 dark:text-white">
                    {school.mrr.toLocaleString()} F
                  </td>
                  <td className="p-4 text-center">
                    {school.status === 'active' && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold dark:bg-green-900/30 dark:text-green-400">
                        <CheckCircle2 size={14} /> À JOUR
                      </div>
                    )}
                    {school.status === 'overdue' && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold dark:bg-orange-900/30 dark:text-orange-400">
                        <AlertTriangle size={14} /> IMPAYÉ
                      </div>
                    )}
                    {school.status === 'suspended' && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold dark:bg-red-900/30 dark:text-red-400">
                        <XCircle size={14} /> SUSPENDU
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end">
                       <button 
                         className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                           school.status === 'suspended' ? 'bg-red-500' : 'bg-slate-200 dark:bg-slate-700'
                         }`}
                         title="Suspendre l'accès (Kill Switch)"
                       >
                         <span
                           className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                             school.status === 'suspended' ? 'translate-x-6' : 'translate-x-1'
                           }`}
                         />
                         <span className="sr-only">Toggle Suspension</span>
                       </button>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                     <button className="p-2 text-slate-400 hover:text-brand-primary hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                       <MoreHorizontal size={20} />
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
          <span>Affichage de {filteredSchools.length} sur {SCHOOLS.length} écoles</span>
          <div className="flex gap-2">
            <button className="hover:text-slate-800 dark:hover:text-white">Précédent</button>
            <button className="hover:text-slate-800 dark:hover:text-white">Suivant</button>
          </div>
        </div>
      </div>
      
      {/* Feature Flags Legend */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800">
           <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-2">
             <Power size={18} />
             Feature Flipping (Rappel)
           </h3>
           <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
             Les fonctionnalités sont activées dynamiquement selon le plan :
           </p>
           <ul className="space-y-2 text-sm">
             <li className="flex items-center gap-2">
               <span className="w-2 h-2 bg-green-500 rounded-full"></span>
               <span className="font-semibold text-slate-700 dark:text-slate-300">Standard :</span>
               <span className="text-slate-500">Pédagogie, Vie Scolaire, Bulletins</span>
             </li>
             <li className="flex items-center gap-2">
               <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
               <span className="font-semibold text-slate-700 dark:text-slate-300">Premium :</span>
               <span className="text-slate-500">+ Finance, Mobile Money, RH</span>
             </li>
             <li className="flex items-center gap-2">
               <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
               <span className="font-semibold text-slate-700 dark:text-slate-300">Gold :</span>
               <span className="text-slate-500">+ WhatsApp, SERFE, API Access</span>
             </li>
           </ul>
        </div>
        
        <div className="p-6 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-800">
           <h3 className="font-bold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
             <AlertTriangle size={18} />
             Politique de Suspension
           </h3>
           <p className="text-sm text-amber-800 dark:text-amber-200">
             Le "Kill Switch" coupe instantanément l'accès à tous les utilisateurs de l'école (Admin, Profs, Parents).
             Une page "Service Suspendu" sera affichée. Les données sont conservées en "Cold Storage" pendant 90 jours avant archivage définitif.
           </p>
        </div>
      </div>

    </div>
  );
};