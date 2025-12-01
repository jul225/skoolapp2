import React, { useState } from 'react';
import { 
  Building2, FileText, CheckCircle2, Search, Download, 
  MapPin, User, Mail, Phone, ExternalLink, Filter, Plus
} from 'lucide-react';

interface SerfeModuleProps {
  view: 'conventions' | 'partners' | 'tracking';
  isDarkMode: boolean;
}

// Mock Data
const INTERNSHIPS = [
  { id: 1, student: 'KOUASSI Amenan', class: 'BTS 2 Gestion', company: 'CIE', status: 'Validé', date: '01/04 - 30/06' },
  { id: 2, student: 'DIALLO Mamadou', class: 'BTS 2 Informatique', company: 'Orange CI', status: 'En attente signature', date: '01/04 - 30/06' },
  { id: 3, student: 'YAO Kouadio', class: 'BT 3 Électronique', company: '-', status: 'Recherche', date: '-' },
  { id: 4, student: 'BAH Mariam', class: 'BTS 2 RH', company: 'SODECI', status: 'En cours', date: '01/03 - 31/05' },
];

const PARTNERS = [
  { id: 1, name: 'Groupe CIE/SODECI', sector: 'Énergie & Eau', contact: 'Mme TOURE', email: 'rh@cie.ci', active: true },
  { id: 2, name: 'Orange Côte d\'Ivoire', sector: 'Télécoms', contact: 'M. KONE', email: 'stages@orange.ci', active: true },
  { id: 3, name: 'NSIA Banque', sector: 'Banque & Assurances', sector_code: 'FIN', contact: 'DRH', email: 'recrutement@nsia.ci', active: false },
  { id: 4, name: 'Port Autonome d\'Abidjan', sector: 'Logistique', contact: 'Service Stage', email: 'stages@paa.ci', active: true },
];

export const SerfeModule: React.FC<SerfeModuleProps> = ({ view, isDarkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors";
  const inputClass = `px-4 py-2 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${isDarkMode ? 'border-slate-700' : 'border-slate-300'}`;

  const renderConventions = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="text-brand-primary" />
            Gestion des Stages & Conventions
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Générez et suivez les documents administratifs.</p>
        </div>
        <div className="flex gap-2">
           <div className="relative">
             <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
             <input 
               type="text" 
               placeholder="Rechercher étudiant..." 
               className={`${inputClass} pl-10`}
               value={searchTerm}
               onChange={e => setSearchTerm(e.target.value)}
             />
           </div>
           <button className="bg-brand-primary text-white px-4 py-2 rounded-lg font-medium shadow-lg shadow-blue-500/30 flex items-center gap-2">
             <Plus size={18} /> Nouvelle Convention
           </button>
        </div>
      </div>

      <div className={cardClass}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700">
              <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Étudiant</th>
              <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Entreprise d'accueil</th>
              <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Période</th>
              <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Statut</th>
              <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {INTERNSHIPS.map((internship) => (
              <tr key={internship.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="p-4">
                  <div className="font-medium text-slate-900 dark:text-white">{internship.student}</div>
                  <div className="text-xs text-slate-500">{internship.class}</div>
                </td>
                <td className="p-4 text-slate-700 dark:text-slate-300">
                  {internship.company !== '-' ? (
                    <div className="flex items-center gap-2">
                      <Building2 size={16} className="text-slate-400" />
                      {internship.company}
                    </div>
                  ) : <span className="text-slate-400 italic">Non trouvé</span>}
                </td>
                <td className="p-4 text-sm text-slate-600 dark:text-slate-400">{internship.date}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    internship.status === 'Validé' ? 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800' :
                    internship.status === 'Recherche' ? 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800' :
                    internship.status === 'En cours' ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800' :
                    'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800'
                  }`}>
                    {internship.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    {internship.status !== 'Recherche' && (
                       <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-500 dark:text-slate-400 transition-colors" title="Télécharger Convention PDF">
                         <Download size={18} />
                       </button>
                    )}
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-brand-primary transition-colors" title="Détails">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderPartners = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="text-brand-primary" />
            Base de Données Partenaires
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">CRM Entreprises et Maîtres de stage.</p>
        </div>
        <div className="flex gap-2">
           <div className="relative">
             <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
             <input 
               type="text" 
               placeholder="Rechercher entreprise..." 
               className={`${inputClass} pl-10`}
             />
           </div>
           <button className="bg-slate-900 dark:bg-white dark:text-slate-900 text-white px-4 py-2 rounded-lg font-medium shadow-lg flex items-center gap-2">
             <Plus size={18} /> Ajouter
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PARTNERS.map(partner => (
          <div key={partner.id} className={`${cardClass} p-5 hover:border-brand-primary dark:hover:border-brand-primary group`}>
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-700 rounded-xl flex items-center justify-center text-slate-400">
                <Building2 size={24} />
              </div>
              {partner.active ? (
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full dark:bg-green-900/30 dark:text-green-400">ACTIF</span>
              ) : (
                <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded-full dark:bg-slate-700 dark:text-slate-400">INACTIF</span>
              )}
            </div>
            
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">{partner.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{partner.sector}</p>
            
            <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <User size={14} className="text-slate-400" />
                {partner.contact}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <Mail size={14} className="text-slate-400" />
                {partner.email}
              </div>
            </div>
            
            <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="flex-1 py-2 text-xs font-bold text-brand-primary bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40">
                 VOIR FICHE
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto pb-10">
      {view === 'conventions' && renderConventions()}
      {view === 'partners' && renderPartners()}
      {view === 'tracking' && (
         <div className="flex flex-col items-center justify-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
            <MapPin size={48} className="text-slate-300 mb-4" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Suivi Géolocalisé</h3>
            <p className="text-slate-500 dark:text-slate-400 text-center max-w-md">
              La carte interactive des stagiaires et la planification des visites professeurs seront disponibles prochainement.
            </p>
         </div>
      )}
    </div>
  );
};