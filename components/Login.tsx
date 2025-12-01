import React, { useState } from 'react';
import { UserRole } from '../types';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Demo helpers to quickly log in as specific roles
  const roles = [
    { role: UserRole.SUPER_ADMIN, label: 'Super Admin', desc: 'Gestion SaaS, Monitoring' },
    { role: UserRole.ADMIN_ECOLE, label: 'Admin École', desc: 'Configuration, Pédagogie' },
    { role: UserRole.DIRECTEUR, label: 'Directeur', desc: 'Pilotage, Validation' },
    { role: UserRole.COMPTABLE, label: 'Comptable', desc: 'Finance, Caisse' },
    { role: UserRole.EDUCATEUR, label: 'Éducateur', desc: 'Vie Scolaire, Discipline' },
    { role: UserRole.SERFE, label: 'SERFE (Tech)', desc: 'Stages, Partenariats' },
    { role: UserRole.ENSEIGNANT, label: 'Enseignant', desc: 'Notes, Cahier de Textes' },
    { role: UserRole.PARENT, label: 'Parent', desc: 'Suivi, Paiement' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default to Admin if form is submitted manually without quick buttons
    onLogin(UserRole.ADMIN_ECOLE);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-brand-dark relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary rounded-full filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="z-10">
          <div className="w-12 h-12 bg-brand-primary rounded-xl flex items-center justify-center font-bold text-2xl mb-6 shadow-lg shadow-blue-500/30">S</div>
          <h1 className="text-4xl font-bold mb-4">SkoolApp 10.0</h1>
          <p className="text-slate-400 text-lg max-w-md">
            L'ERP éducatif "Offline-First" conçu pour les établissements modernes. 
            Zéro perte de données, 100% de fiabilité.
          </p>
        </div>

        <div className="z-10 space-y-4">
          <div className="flex items-center gap-3">
             <div className="p-1 bg-green-500/20 rounded-full"><CheckCircle2 size={20} className="text-green-500" /></div>
             <span className="text-slate-300 font-medium">Gestion Financière & Mobile Money</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="p-1 bg-blue-500/20 rounded-full"><CheckCircle2 size={20} className="text-blue-500" /></div>
             <span className="text-slate-300 font-medium">Génération Bulletins Instantanée</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="p-1 bg-purple-500/20 rounded-full"><CheckCircle2 size={20} className="text-purple-500" /></div>
             <span className="text-slate-300 font-medium">Portail Parents & Application Mobile</span>
          </div>
        </div>
        
        <div className="text-slate-500 text-sm">
          © 2024 SkoolApp Inc. v10.0.1
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Connexion</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Accédez à votre espace de travail sécurisé.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email professionnel</label>
              <input 
                id="email"
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all outline-none"
                placeholder="nom@ecole.ci"
              />
            </div>
            <div>
              <label htmlFor="pass" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Mot de passe</label>
              <input 
                id="pass"
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all outline-none"
                placeholder="••••••••"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" type="checkbox" className="h-4 w-4 text-brand-primary border-gray-300 dark:border-gray-600 rounded focus:ring-brand-primary bg-white dark:bg-slate-800" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 dark:text-slate-400">Se souvenir de moi</label>
              </div>
              <a href="#" className="text-sm font-medium text-brand-primary hover:text-blue-700">Mot de passe oublié ?</a>
            </div>

            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors">
              Se connecter
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-slate-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-slate-50 dark:bg-slate-950 text-slate-500">Démo Rapide (Simuler un rôle)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {roles.map((r) => (
              <button 
                key={r.role}
                onClick={() => onLogin(r.role)}
                className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-brand-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group text-left"
              >
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">{r.label}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">{r.desc}</div>
                </div>
                <ArrowRight size={14} className="text-slate-300 group-hover:text-brand-primary" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;