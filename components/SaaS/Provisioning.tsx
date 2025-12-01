
import React, { useState, useEffect } from 'react';
import { 
  Server, Globe, Database, Shield, CheckCircle2, 
  Rocket, Terminal, Cpu, Loader2, ArrowRight, Copy
} from 'lucide-react';

interface ProvisioningProps {
  isDarkMode: boolean;
}

export const Provisioning: React.FC<ProvisioningProps> = ({ isDarkMode }) => {
  const [formData, setFormData] = useState({
    schoolName: '',
    subdomain: '',
    country: 'Côte d\'Ivoire',
    adminEmail: '',
    plan: 'PREMIUM'
  });

  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  // Auto-generate subdomain from school name
  useEffect(() => {
    if (!isDeploying && !isSuccess) {
      const slug = formData.schoolName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .substring(0, 12);
      setFormData(prev => ({ ...prev, subdomain: slug }));
    }
  }, [formData.schoolName]);

  const handleDeploy = () => {
    if (!formData.schoolName || !formData.adminEmail) return;

    setIsDeploying(true);
    setDeployStep([]);

    const steps = [
      { msg: 'Initialisation du conteneur (Docker)...', delay: 800 },
      { msg: 'Configuration de la base de données PostgreSQL...', delay: 1800 },
      { msg: 'Application des politiques RLS (Row Level Security)...', delay: 2800 },
      { msg: 'Génération des clés API & Webhooks...', delay: 3600 },
      { msg: 'Configuration du sous-domaine DNS...', delay: 4200 },
      { msg: 'Envoi de l\'email de bienvenue...', delay: 5000 },
    ];

    let accumulatedDelay = 0;

    steps.forEach((step, index) => {
      accumulatedDelay = step.delay;
      setTimeout(() => {
        setDeployStep(prev => [...prev, step.msg]);
        if (index === steps.length - 1) {
          setTimeout(() => setIsSuccess(true), 1000);
        }
      }, step.delay);
    });
  };

  const inputClass = `w-full px-4 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${
    isDarkMode ? 'border-slate-700' : 'border-slate-300'
  }`;
  
  const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5";

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto py-12 animate-fade-in">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-green-100 dark:border-green-900 overflow-hidden text-center p-12">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Déploiement Réussi !</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-lg mx-auto">
            L'environnement pour <strong>{formData.schoolName}</strong> a été créé avec succès. L'email d'activation a été envoyé à l'administrateur.
          </p>

          <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 max-w-lg mx-auto text-left border border-slate-200 dark:border-slate-700">
             <div className="mb-4">
               <label className="text-xs font-bold text-slate-500 uppercase">URL d'accès</label>
               <div className="flex items-center justify-between mt-1 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                 <span className="text-brand-primary font-mono font-medium">https://{formData.subdomain}.skoolapp.ci</span>
                 <Copy size={16} className="text-slate-400 cursor-pointer hover:text-slate-600" />
               </div>
             </div>
             <div>
               <label className="text-xs font-bold text-slate-500 uppercase">Admin Initial</label>
               <div className="flex items-center gap-2 mt-1">
                 <div className="w-2 h-2 rounded-full bg-green-500"></div>
                 <span className="text-slate-900 dark:text-white font-medium">{formData.adminEmail}</span>
               </div>
             </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
             <button 
               onClick={() => { setIsSuccess(false); setIsDeploying(false); setFormData({...formData, schoolName: '', adminEmail: ''}); }}
               className="px-6 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
             >
               Déployer une autre école
             </button>
             <button className="px-6 py-2.5 bg-brand-primary text-white font-medium rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2">
               Accéder au Dashboard
               <ArrowRight size={18} />
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-10 animate-fade-in">
      
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Rocket className="text-brand-primary" />
          Provisioning One-Click
        </h1>
        <p className="text-slate-500 dark:text-slate-400">Déployez un nouvel environnement école complet en moins de 2 minutes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden">
            {isDeploying && (
               <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-8">
                  <div className="w-16 h-16 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mb-6"></div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Déploiement en cours...</h3>
                  <div className="w-full max-w-md bg-slate-900 rounded-lg p-4 font-mono text-xs text-green-400 h-48 overflow-y-auto border border-slate-700 shadow-inner">
                    <p className="opacity-50 mb-2">// SkoolApp Automated Provisioning Protocol v10.0</p>
                    {deployStep.map((step, i) => (
                      <p key={i} className="mb-1 flex gap-2">
                        <span className="text-blue-400">➜</span> {step}
                      </p>
                    ))}
                    <span className="animate-pulse">_</span>
                  </div>
               </div>
            )}

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Server size={20} className="text-slate-400" />
              Configuration de l'Instance
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="md:col-span-2">
                <label className={labelClass}>Nom de l'Établissement</label>
                <input 
                  type="text" 
                  placeholder="ex: Collège Moderne d'Abidjan"
                  value={formData.schoolName}
                  onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Sous-domaine (URL)</label>
                <div className="flex items-center">
                  <span className="bg-slate-100 dark:bg-slate-700 border border-r-0 border-slate-300 dark:border-slate-600 rounded-l-lg px-3 py-2.5 text-slate-500 text-sm">
                    https://
                  </span>
                  <input 
                    type="text" 
                    value={formData.subdomain}
                    onChange={(e) => setFormData({...formData, subdomain: e.target.value})}
                    className={`${inputClass} rounded-l-none border-l-0`}
                  />
                  <span className="bg-slate-100 dark:bg-slate-700 border border-l-0 border-slate-300 dark:border-slate-600 rounded-r-lg px-3 py-2.5 text-slate-500 text-sm font-medium">
                    .skoolapp.ci
                  </span>
                </div>
              </div>

              <div>
                <label className={labelClass}>Pays / Zone</label>
                <select 
                  value={formData.country}
                  onChange={(e) => setFormData({...formData, country: e.target.value})}
                  className={inputClass}
                >
                  <option>Côte d'Ivoire</option>
                  <option>Sénégal</option>
                  <option>Cameroun</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Email Administrateur Principal</label>
                <input 
                  type="email" 
                  placeholder="directeur@ecole.ci"
                  value={formData.adminEmail}
                  onChange={(e) => setFormData({...formData, adminEmail: e.target.value})}
                  className={inputClass}
                />
                <p className="text-xs text-slate-500 mt-1">Un mot de passe temporaire sera envoyé à cette adresse.</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-700">
               <label className={labelClass}>Offre Souscrite</label>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                 {['STANDARD', 'PREMIUM', 'GOLD'].map((plan) => (
                   <div 
                     key={plan}
                     onClick={() => setFormData({...formData, plan})}
                     className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                       formData.plan === plan 
                       ? 'border-brand-primary bg-blue-50 dark:bg-blue-900/20' 
                       : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                     }`}
                   >
                     <div className="flex items-center justify-between mb-2">
                       <span className={`text-sm font-bold ${
                         formData.plan === plan ? 'text-brand-primary' : 'text-slate-600 dark:text-slate-300'
                       }`}>{plan}</span>
                       {formData.plan === plan && <CheckCircle2 size={16} className="text-brand-primary" />}
                     </div>
                     <p className="text-xs text-slate-500">
                       {plan === 'STANDARD' ? 'Pédagogie + Bulletins' :
                        plan === 'PREMIUM' ? 'Standard + Finance + RH' :
                        'Tout inclus + WhatsApp'}
                     </p>
                   </div>
                 ))}
               </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button 
                onClick={handleDeploy}
                disabled={!formData.schoolName || !formData.adminEmail}
                className="px-8 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/30 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Rocket size={20} />
                Lancer le Déploiement
              </button>
            </div>
          </div>
        </div>

        {/* Info Column */}
        <div className="space-y-6">
          <div className="p-6 bg-slate-900 rounded-2xl text-white shadow-xl">
             <div className="flex items-center gap-3 mb-4 text-blue-400">
               <Terminal size={24} />
               <h3 className="font-bold">Architecture Technique</h3>
             </div>
             <div className="space-y-4 text-sm text-slate-300">
               <div className="flex items-start gap-3">
                  <Database size={16} className="mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Isolation des Données</p>
                    <p className="text-xs opacity-70">Technologie RLS (Row Level Security). Chaque école ne voit que ses données.</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <Shield size={16} className="mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Sécurité</p>
                    <p className="text-xs opacity-70">Certificat SSL Wildcard *.skoolapp.ci généré automatiquement.</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <Cpu size={16} className="mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Scalabilité</p>
                    <p className="text-xs opacity-70">Allocation dynamique des ressources sur le cluster Kubernetes.</p>
                  </div>
               </div>
             </div>
          </div>

          <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
             <h3 className="font-bold text-slate-900 dark:text-white mb-2">Checklist Avant Déploiement</h3>
             <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
               <li className="flex items-center gap-2">
                 <CheckCircle2 size={16} className="text-green-500" /> Contrat signé
               </li>
               <li className="flex items-center gap-2">
                 <CheckCircle2 size={16} className="text-green-500" /> Frais de mise en service (200K) réglés
               </li>
               <li className="flex items-center gap-2">
                 <CheckCircle2 size={16} className="text-green-500" /> Logo de l'école récupéré
               </li>
             </ul>
          </div>
        </div>

      </div>
    </div>
  );
};
