
import React, { useState } from 'react';
import { 
  Mail, MessageSquare, Send, Users, AlertTriangle, 
  Smartphone, Bell, Check, Search, Paperclip, ChevronRight, Inbox, Filter,
  Archive, FileText, Trash2, Edit3, RotateCcw, Briefcase, UserCog, UserPlus, X
} from 'lucide-react';
import { User, UserRole } from '../types';

interface MessagingProps {
  user: User;
  isDarkMode: boolean;
}

// --- MOCK DATA ---

const MOCK_INBOX = [
  { id: 1, from: 'Direction', subject: 'Fermeture exceptionnelle ce vendredi', preview: 'En raison de travaux de maintenance sur le réseau électrique...', date: 'Auj, 09:30', type: 'urgent', read: false },
  { id: 2, from: 'M. KONE (Maths)', subject: 'Devoir de classe reporté', preview: 'Le devoir prévu pour mardi est décalé à jeudi 14h.', date: 'Hier, 16:45', type: 'info', read: true },
  { id: 3, from: 'Scolarité', subject: 'Rappel : Échéance 2ème versement', preview: 'Nous vous rappelons que la date limite est fixée au 31 Mars.', date: '10 Mars', type: 'finance', read: true },
  { id: 4, from: 'Vie Scolaire', subject: 'Absence non justifiée', preview: 'Votre enfant était absent au cours de 08h00.', date: '08 Mars', type: 'alert', read: true },
];

const MOCK_SENT = [
  { id: 101, to: 'Tous les Parents', subject: 'Invitation à la réunion de rentrée', preview: 'Chers parents, nous vous invitons à la réunion annuelle...', date: '15 Sep', type: 'general', read: true },
  { id: 102, to: 'Classe 3ème A', subject: 'Sortie Pédagogique - Zoo', preview: 'Le car partira à 07h00 précise. N\'oubliez pas les casquettes.', date: '10 Fév', type: 'info', read: true },
  { id: 103, to: 'Enseignants', subject: 'Note de service : Conseils de classe', preview: 'Le planning des conseils du 2ème trimestre est disponible.', date: '05 Jan', type: 'urgent', read: true },
];

const MOCK_DRAFTS = [
  { id: 201, to: 'Parents (2nde C)', subject: 'Résultats partiels T2', preview: 'Madame, Monsieur, voici les tendances du...', date: 'Modifié il y a 2h', type: 'draft', read: true },
  { id: 202, to: 'M. LE MAIRE', subject: 'Demande de subvention', preview: 'Objet : Sollicitation pour la rénovation de la toiture...', date: 'Modifié hier', type: 'draft', read: true },
];

const MOCK_ARCHIVED = [
  { id: 301, from: 'Système', subject: 'Maintenance Serveur Terminée', preview: 'La mise à jour v9.5 a été déployée avec succès.', date: '12 Déc 2023', type: 'tech', read: true },
  { id: 302, from: 'Cantine', subject: 'Menu de la semaine 42', preview: 'Lundi : Riz Gras. Mardi : Foutou...', date: '20 Nov 2023', type: 'info', read: true },
];

export const Messaging: React.FC<MessagingProps> = ({ user, isDarkMode }) => {
  const [activeView, setActiveView] = useState<'inbox' | 'sent' | 'drafts' | 'archived' | 'compose'>('inbox');
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);

  // Compose State
  const [composeTarget, setComposeTarget] = useState('all_parents');
  const [composeChannels, setComposeChannels] = useState({
    push: true,
    email: false,
    sms: false,
    whatsapp: false
  });

  const cardClass = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm h-full flex flex-col transition-colors";
  const inputClass = `w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors focus:ring-2 focus:ring-brand-primary outline-none ${
    isDarkMode ? 'border-slate-700 focus:border-brand-primary' : 'border-slate-200'
  }`;

  // Helper to get data based on view
  const getCurrentMessages = () => {
    switch (activeView) {
      case 'sent': return MOCK_SENT;
      case 'drafts': return MOCK_DRAFTS;
      case 'archived': return MOCK_ARCHIVED;
      default: return MOCK_INBOX;
    }
  };

  const getPageTitle = () => {
    switch (activeView) {
      case 'sent': return { title: 'Messages Envoyés', icon: <Send size={20} className="text-brand-primary" /> };
      case 'drafts': return { title: 'Brouillons', icon: <FileText size={20} className="text-brand-primary" /> };
      case 'archived': return { title: 'Archives', icon: <Archive size={20} className="text-brand-primary" /> };
      default: return { title: 'Boîte de Réception', icon: <Inbox size={20} className="text-brand-primary" /> };
    }
  };

  const renderMessageListView = () => {
    const messages = getCurrentMessages();
    const { title, icon } = getPageTitle();

    return (
      <div className="flex-1 flex flex-col h-full">
        {/* Header List */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
            {icon}
            {title}
          </h3>
          <div className="flex gap-2">
             <div className="relative hidden md:block">
                <Search size={16} className="absolute left-3 top-3 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Rechercher..." 
                  className={`pl-9 pr-4 py-2 rounded-lg text-sm border bg-transparent ${isDarkMode ? 'border-slate-700 text-white' : 'border-slate-200 text-slate-800'}`}
                />
             </div>
             <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
               <Filter size={20} />
             </button>
          </div>
        </div>
        
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
             <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8">
                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-700/50 rounded-full flex items-center justify-center mb-4">
                  {activeView === 'sent' ? <Send size={24} /> : activeView === 'drafts' ? <FileText size={24} /> : <Inbox size={24} />}
                </div>
                <p>Aucun message ici</p>
             </div>
          ) : (
            messages.map((m) => {
              const msg = m as any;
              return (
              <div 
                key={msg.id}
                onClick={() => setSelectedMessage(msg.id)}
                className={`p-4 border-b border-slate-100 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
                  !msg.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                } ${selectedMessage === msg.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-brand-primary' : ''}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    {msg.type === 'urgent' && <AlertTriangle size={16} className="text-red-500" />}
                    {activeView === 'sent' || activeView === 'drafts' ? (
                       <span className="font-semibold text-sm text-slate-900 dark:text-white">À: {msg.to}</span>
                    ) : (
                       <span className={`font-semibold text-sm ${!msg.read ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                         {msg.from}
                       </span>
                    )}
                    {!msg.read && <span className="w-2 h-2 bg-brand-primary rounded-full"></span>}
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">{msg.date}</span>
                </div>
                <h4 className={`text-sm mb-1 ${!msg.read ? 'font-bold text-slate-800 dark:text-slate-200' : 'font-medium text-slate-600 dark:text-slate-400'}`}>
                  {msg.subject}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-500 line-clamp-2">
                  {msg.preview}
                </p>
              </div>
            )})
          )}
        </div>
      </div>
    );
  };

  const renderCompose = () => (
    <div className="p-6 h-full flex flex-col">
      <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-6 flex items-center gap-2">
        <Send size={20} className="text-brand-primary" />
        Nouvelle Diffusion
      </h3>
      
      <div className="space-y-6 flex-1 overflow-y-auto pr-2">
        {/* Target Audience */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Destinataires</label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
             <button 
               onClick={() => setComposeTarget('all_parents')}
               className={`p-3 rounded-xl border text-left transition-all ${
                 composeTarget === 'all_parents' 
                 ? 'border-brand-primary bg-blue-50 dark:bg-blue-900/20 text-brand-primary' 
                 : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-300'
               }`}
             >
               <div className="flex items-center gap-2 font-semibold mb-1"><Users size={16} /> Tous les Parents</div>
               <div className="text-xs opacity-70">Envoi global à toute l'école</div>
             </button>
             <button 
               onClick={() => setComposeTarget('class')}
               className={`p-3 rounded-xl border text-left transition-all ${
                 composeTarget === 'class' 
                 ? 'border-brand-primary bg-blue-50 dark:bg-blue-900/20 text-brand-primary' 
                 : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-300'
               }`}
             >
               <div className="flex items-center gap-2 font-semibold mb-1"><GraduationCapIcon size={16} /> Par Classe</div>
               <div className="text-xs opacity-70">Cibler un niveau spécifique</div>
             </button>
             <button 
               onClick={() => setComposeTarget('all_teachers')}
               className={`p-3 rounded-xl border text-left transition-all ${
                 composeTarget === 'all_teachers' 
                 ? 'border-brand-primary bg-blue-50 dark:bg-blue-900/20 text-brand-primary' 
                 : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-300'
               }`}
             >
               <div className="flex items-center gap-2 font-semibold mb-1"><Briefcase size={16} /> Tous les Enseignants</div>
               <div className="text-xs opacity-70">Notes de service, Conseils...</div>
             </button>
             <button 
               onClick={() => setComposeTarget('staff')}
               className={`p-3 rounded-xl border text-left transition-all ${
                 composeTarget === 'staff' 
                 ? 'border-brand-primary bg-blue-50 dark:bg-blue-900/20 text-brand-primary' 
                 : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-300'
               }`}
             >
               <div className="flex items-center gap-2 font-semibold mb-1"><UserCog size={16} /> Personnel Admin</div>
               <div className="text-xs opacity-70">Censeurs, Éducateurs, Compta</div>
             </button>
             <button 
               onClick={() => setComposeTarget('individual')}
               className={`p-3 rounded-xl border text-left transition-all ${
                 composeTarget === 'individual' 
                 ? 'border-brand-primary bg-blue-50 dark:bg-blue-900/20 text-brand-primary' 
                 : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-300'
               }`}
             >
               <div className="flex items-center gap-2 font-semibold mb-1"><UserPlus size={16} /> Sélection Individuelle</div>
               <div className="text-xs opacity-70">Chercher un élève, parent ou prof</div>
             </button>
          </div>

          {composeTarget === 'individual' && (
             <div className="mt-4 animate-fade-in">
                <div className="relative">
                   <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                   <input 
                     type="text" 
                     placeholder="Rechercher un destinataire (Nom, Matricule...)" 
                     className={inputClass + " pl-10"} 
                     autoFocus
                   />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                   {/* Mock selected tags */}
                   <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-sm text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                      KOUASSI Amenan (2nde C) 
                      <button className="hover:text-red-500 transition-colors ml-1"><X size={14}/></button>
                   </span>
                </div>
             </div>
          )}
        </div>

        {/* Channels */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Canaux de diffusion</label>
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'push', label: 'App Push', icon: <Bell size={16} />, free: true },
              { id: 'email', label: 'Email', icon: <Mail size={16} />, free: true },
              { id: 'sms', label: 'SMS', icon: <Smartphone size={16} />, free: false, cost: '25 F' },
              { id: 'whatsapp', label: 'WhatsApp', icon: <MessageSquare size={16} />, free: false, cost: '15 F' },
            ].map((channel) => (
              <button
                key={channel.id}
                onClick={() => setComposeChannels(prev => ({ ...prev, [channel.id]: !prev[channel.id as keyof typeof composeChannels] }))}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                  composeChannels[channel.id as keyof typeof composeChannels]
                  ? 'bg-slate-800 text-white border-slate-800 dark:bg-white dark:text-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700'
                }`}
              >
                {channel.icon}
                {channel.label}
                {!channel.free && (
                   <span className="ml-1 text-[10px] bg-orange-100 text-orange-700 px-1.5 rounded-full dark:bg-orange-900/30 dark:text-orange-400">
                     {channel.cost}
                   </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div>
           <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
           <input type="text" placeholder="Objet du message" className={`${inputClass} mb-3`} />
           <textarea 
             placeholder="Rédigez votre message ici..." 
             className={`${inputClass} min-h-[150px] resize-none`}
           ></textarea>
           <div className="mt-2 flex justify-between items-center text-xs text-slate-500">
              <button className="flex items-center gap-1 hover:text-brand-primary">
                 <Paperclip size={14} /> Joindre un fichier
              </button>
              <span>0 / 160 caractères (pour SMS)</span>
           </div>
        </div>
      </div>

      <div className="pt-6 mt-auto border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3">
         <button className="px-6 py-2.5 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors">
           Brouillon
         </button>
         <button className="px-6 py-2.5 bg-brand-primary text-white font-medium rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2">
           <Send size={18} />
           Envoyer maintenant
         </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] animate-fade-in pb-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full">
        
        {/* Left Sidebar / Navigation */}
        <div className="md:col-span-3 lg:col-span-2 flex flex-col gap-2">
          <button 
            onClick={() => setActiveView('compose')}
            className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold mb-4 transition-all shadow-md ${
              activeView === 'compose' 
              ? 'bg-brand-primary text-white shadow-blue-500/30' 
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Send size={18} />
            <span className="hidden md:inline">Nouveau</span>
          </button>

          <nav className="space-y-1">
            {[
              { id: 'inbox', label: 'Boîte de réception', icon: <Inbox size={18} />, count: 3 },
              { id: 'sent', label: 'Envoyés', icon: <Send size={18} />, count: 0 },
              { id: 'drafts', label: 'Brouillons', icon: <FileText size={18} />, count: 2 },
              { id: 'archived', label: 'Archives', icon: <Archive size={18} />, count: 0 },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveView(item.id as any); setSelectedMessage(null); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-colors ${
                  activeView === item.id 
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-medium' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="hidden md:inline">{item.label}</span>
                </div>
                {item.count > 0 && (
                  <span className="text-xs bg-brand-primary text-white px-2 py-0.5 rounded-full font-bold">
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
          
          {user.role === UserRole.ADMIN_ECOLE && (
            <div className="mt-auto p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 hidden md:block">
              <p className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase mb-2">Solde SMS</p>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">4.520 F</div>
              <button className="text-xs text-brand-primary font-medium hover:underline">Recharger le compte</button>
            </div>
          )}
        </div>

        {/* Middle / Main Content */}
        <div className="md:col-span-9 lg:col-span-10">
          <div className={cardClass}>
            {activeView === 'compose' ? (
              renderCompose()
            ) : (
              <div className="flex h-full">
                {/* List */}
                <div className={`w-full lg:w-5/12 border-r border-slate-100 dark:border-slate-700 flex flex-col ${selectedMessage !== null ? 'hidden lg:flex' : ''}`}>
                  {renderMessageListView()}
                </div>
                
                {/* Detail View */}
                <div className={`w-full lg:w-7/12 flex-col ${selectedMessage !== null ? 'flex' : 'hidden lg:flex'}`}>
                   {selectedMessage ? (
                     <div className="flex-1 flex flex-col h-full">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                           <button 
                             onClick={() => setSelectedMessage(null)}
                             className="lg:hidden flex items-center gap-1 text-slate-500 hover:text-slate-800"
                           >
                             <ChevronRight size={20} className="rotate-180" /> Retour
                           </button>
                           <div className="flex gap-2 ml-auto">
                              {activeView === 'archived' && (
                                <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg" title="Désarchiver">
                                  <RotateCcw size={18} />
                                </button>
                              )}
                              {activeView !== 'drafts' && (
                                <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg" title="Archiver">
                                  <Archive size={18} />
                                </button>
                              )}
                              <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg" title="Supprimer">
                                <Trash2 size={18} />
                              </button>
                           </div>
                        </div>
                        
                        <div className="p-8 flex-1 overflow-y-auto">
                          {(() => {
                            const messages = getCurrentMessages();
                            const msg = messages.find(m => m.id === selectedMessage) as any;
                            if (!msg) return null;
                            return (
                              <>
                                <div className="flex items-center gap-3 mb-6">
                                   <div className={`text-sm px-3 py-1 rounded-full font-medium ${
                                     msg.type === 'urgent' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                     msg.type === 'finance' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                     msg.type === 'draft' ? 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300' :
                                     'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                   }`}>
                                     {msg.type.toUpperCase()}
                                   </div>
                                </div>
                                
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{msg.subject}</h2>
                                <div className="flex items-center gap-4 mb-8">
                                   <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold">
                                     {(msg.from || msg.to || '?').charAt(0)}
                                   </div>
                                   <div>
                                     <p className="font-bold text-slate-800 dark:text-slate-200">
                                       {activeView === 'sent' || activeView === 'drafts' ? `À : ${msg.to}` : `De : ${msg.from}`}
                                     </p>
                                     <p className="text-xs text-slate-500">{msg.date}</p>
                                   </div>
                                </div>
                                <div className="prose dark:prose-invert text-slate-600 dark:text-slate-300">
                                  <p>{msg.preview}</p>
                                  <p className="mt-4">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                  </p>
                                  {activeView === 'sent' && (
                                    <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-slate-700 text-xs">
                                      <p className="font-bold mb-2">Rapport d'envoi :</p>
                                      <div className="grid grid-cols-3 gap-4">
                                        <div><span className="text-green-600 font-bold">98%</span> Délivrés</div>
                                        <div><span className="text-slate-500 font-bold">452</span> SMS</div>
                                        <div><span className="text-slate-500 font-bold">320</span> Emails</div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                                
                                {activeView === 'drafts' && (
                                  <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                                    <button 
                                      onClick={() => setActiveView('compose')}
                                      className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white font-medium rounded-xl hover:bg-blue-600 transition-colors"
                                    >
                                      <Edit3 size={18} /> Reprendre la rédaction
                                    </button>
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                     </div>
                   ) : (
                     <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4">
                           {activeView === 'sent' ? <Send size={32} /> : activeView === 'drafts' ? <FileText size={32} /> : activeView === 'archived' ? <Archive size={32} /> : <Inbox size={32} />}
                        </div>
                        <p className="text-lg font-medium text-slate-600 dark:text-slate-300">Sélectionnez un message</p>
                        <p className="text-sm">Cliquez sur un élément dans la liste pour afficher les détails.</p>
                     </div>
                   )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple Icons wrappers for missing Lucide icons in standard set
const GraduationCapIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
);
const FileTextIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
);
const PrinterIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
);
