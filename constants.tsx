
import React from 'react';
import { 
  LayoutDashboard, Users, GraduationCap, Banknote, CalendarDays, 
  Settings, FileText, Bell, ShieldCheck, ClipboardList, Wallet, 
  UserCheck, Briefcase, BookOpen, Baby, BarChart3, Lock, Printer, AlertCircle,
  Building2, FileCheck, MapPin, Mail, MessageSquare
} from 'lucide-react';
import { UserRole, MenuSection, KPI } from './types';

// Configuration des menus par rôle selon le Cahier des Charges
export const ROLE_MENUS: Record<UserRole, MenuSection[]> = {
  [UserRole.SUPER_ADMIN]: [
    {
      title: 'Global',
      items: [
        { id: 'sa-dash', label: 'Dashboard SaaS', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'sa-provision', label: 'Provisioning', icon: <ShieldCheck size={20} />, path: '/provisioning' },
        { id: 'sa-subs', label: 'Abonnements', icon: <Wallet size={20} />, path: '/subscriptions' },
        { id: 'sa-tech', label: 'Monitoring', icon: <BarChart3 size={20} />, path: '/monitoring' },
      ]
    }
  ],
  [UserRole.ADMIN_ECOLE]: [
    {
      title: 'Pilotage',
      items: [
        { id: 'adm-dash', label: 'Tableau de Bord', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'adm-msg', label: 'Messagerie & Diffusion', icon: <Mail size={20} />, path: '/messages', badge: 2 },
      ]
    },
    {
      title: 'Pédagogie',
      items: [
        { id: 'adm-students', label: 'Élèves & Inscriptions', icon: <Users size={20} />, path: '/students' },
        { id: 'adm-classes', label: 'Classes & Matières', icon: <GraduationCap size={20} />, path: '/classes' },
        { id: 'adm-bulletins', label: 'Bulletins & Conseils', icon: <FileText size={20} />, path: '/bulletins' },
        { id: 'adm-schedule', label: 'Emploi du Temps', icon: <CalendarDays size={20} />, path: '/schedule', badge: 1 },
      ]
    },
    {
      title: 'Configuration',
      items: [
        { id: 'adm-settings', label: 'Paramètres École', icon: <Settings size={20} />, path: '/settings' },
      ]
    }
  ],
  [UserRole.DIRECTEUR]: [
    {
      title: 'Stratégie',
      items: [
        { id: 'dir-dash', label: 'Vision 360°', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'dir-msg', label: 'Communication', icon: <MessageSquare size={20} />, path: '/messages' },
        { id: 'dir-fin', label: 'Reporting Financier', icon: <Banknote size={20} />, path: '/finance-view' },
        { id: 'dir-rh', label: 'Ressources Humaines', icon: <Briefcase size={20} />, path: '/hr' },
      ]
    },
    {
      title: 'Validations',
      items: [
        { id: 'dir-valid', label: 'Signatures & Paie', icon: <UserCheck size={20} />, path: '/validations', badge: 5 },
      ]
    }
  ],
  [UserRole.COMPTABLE]: [
    {
      title: 'Trésorerie',
      items: [
        { id: 'cpt-dash', label: 'Situation Financière', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'cpt-caisse', label: 'Caisse & Encaissements', icon: <Wallet size={20} />, path: '/caisse' },
        { id: 'cpt-recouvr', label: 'Recouvrement', icon: <Bell size={20} />, path: '/recovery', badge: 12 },
        { id: 'cpt-dep', label: 'Dépenses', icon: <Banknote size={20} />, path: '/expenses' },
      ]
    },
    {
      title: 'RH & Paie',
      items: [
        { id: 'cpt-paie', label: 'Salaires & Vacations', icon: <Users size={20} />, path: '/payroll' },
      ]
    }
  ],
  [UserRole.EDUCATEUR]: [
    {
      title: 'Vie Scolaire',
      items: [
        { id: 'edu-dash', label: 'Tableau de Bord', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'edu-msg', label: 'Messagerie', icon: <Mail size={20} />, path: '/messages', badge: 4 },
        { id: 'edu-abs', label: 'Absences & Retards', icon: <UserCheck size={20} />, path: '/attendance' },
        { id: 'edu-disc', label: 'Discipline', icon: <ShieldCheck size={20} />, path: '/discipline' },
        { id: 'edu-id', label: 'Cartes Scolaires', icon: <Printer size={20} />, path: '/id-cards' },
      ]
    }
  ],
  [UserRole.SERFE]: [
    {
      title: 'Relations Entreprises',
      items: [
        { id: 'serfe-dash', label: 'Tableau de Bord', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'serfe-msg', label: 'Messagerie', icon: <Mail size={20} />, path: '/messages' },
        { id: 'serfe-conventions', label: 'Gestion Stages', icon: <FileCheck size={20} />, path: '/conventions', badge: 4 },
        { id: 'serfe-partners', label: 'Base Partenaires', icon: <Building2 size={20} />, path: '/partners' },
        { id: 'serfe-suivi', label: 'Visites & Suivi', icon: <MapPin size={20} />, path: '/tracking' },
      ]
    }
  ],
  [UserRole.ENSEIGNANT]: [
    {
      title: 'Ma Classe',
      items: [
        { id: 'ens-dash', label: 'Mon Espace', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'ens-msg', label: 'Messagerie', icon: <Mail size={20} />, path: '/messages', badge: 1 },
        { id: 'ens-schedule', label: 'Emploi du Temps', icon: <CalendarDays size={20} />, path: '/schedule' },
        { id: 'ens-notes', label: 'Saisie Notes', icon: <ClipboardList size={20} />, path: '/grades' },
        { id: 'ens-txt', label: 'Cahier de Textes', icon: <BookOpen size={20} />, path: '/textbook' },
        { id: 'ens-appel', label: 'Appel (Présence)', icon: <UserCheck size={20} />, path: '/roll-call' },
      ]
    },
    {
      title: 'Administratif',
      items: [
        { id: 'ens-vac', label: 'Mes Vacations', icon: <Banknote size={20} />, path: '/my-payments' },
      ]
    }
  ],
  [UserRole.PARENT]: [
    {
      title: 'Famille',
      items: [
        { id: 'par-dash', label: 'Accueil', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { id: 'par-msg', label: 'Notifications', icon: <Bell size={20} />, path: '/messages', badge: 3 },
        { id: 'par-notes', label: 'Notes & Bulletins', icon: <FileText size={20} />, path: '/grades' },
        { id: 'par-abs', label: 'Absences', icon: <CalendarDays size={20} />, path: '/absences' },
        { id: 'par-fin', label: 'Paiements', icon: <Banknote size={20} />, path: '/payments' },
      ]
    }
  ]
};

// Mock KPIs par rôle
// Adding dark mode classes to color strings
export const ROLE_KPIS: Record<UserRole, KPI[]> = {
  [UserRole.SUPER_ADMIN]: [
    { label: 'Écoles Actives', value: '48', trend: '+2', trendColor: 'text-brand-success', icon: <Briefcase />, color: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'MRR', value: '12.5M FCFA', trend: '+8%', trendColor: 'text-brand-success', icon: <Banknote />, color: 'bg-green-100 dark:bg-green-900/30' },
  ],
  [UserRole.ADMIN_ECOLE]: [
    { label: 'Total Élèves', value: '1,240', trend: 'Effectif stable', trendColor: 'text-gray-500', icon: <Users />, color: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Professeurs Présents', value: '98%', trend: '-2 absents', trendColor: 'text-brand-warning', icon: <UserCheck />, color: 'bg-green-100 dark:bg-green-900/30' },
    { label: 'Bulletins Générés', value: '85%', trend: 'En cours', trendColor: 'text-brand-primary', icon: <FileText />, color: 'bg-purple-100 dark:bg-purple-900/30' },
  ],
  [UserRole.DIRECTEUR]: [
    { label: 'Taux Recouvrement', value: '82%', trend: '+15%', trendColor: 'text-brand-success', icon: <Banknote />, color: 'bg-green-100 dark:bg-green-900/30' },
    { label: 'Masse Salariale', value: '4.2M', trend: 'Ce mois', trendColor: 'text-gray-500', icon: <Users />, color: 'bg-orange-100 dark:bg-orange-900/30' },
    { label: 'Alertes Cashflow', value: '0', trend: 'Sain', trendColor: 'text-brand-success', icon: <ShieldCheck />, color: 'bg-blue-100 dark:bg-blue-900/30' },
  ],
  [UserRole.COMPTABLE]: [
    { label: 'Caisse du Jour', value: '850.000 F', trend: 'Fermée', trendColor: 'text-brand-success', icon: <Wallet />, color: 'bg-green-100 dark:bg-green-900/30' },
    { label: 'Impayés (Scolarité)', value: '12.4M F', trend: 'Critique', trendColor: 'text-brand-danger', icon: <Banknote />, color: 'bg-red-100 dark:bg-red-900/30' },
    { label: 'En attente Mobile Money', value: '15', trend: 'Transactions', trendColor: 'text-brand-primary', icon: <Bell />, color: 'bg-blue-100 dark:bg-blue-900/30' },
  ],
  [UserRole.EDUCATEUR]: [
    { label: 'Taux de Présence', value: '94%', trend: '-2% vs hier', trendColor: 'text-brand-warning', icon: <UserCheck />, color: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Absences (Jour)', value: '42', trend: '15 justifiées', trendColor: 'text-brand-danger', icon: <AlertCircle />, color: 'bg-red-100 dark:bg-red-900/30' },
    { label: 'Cartes à Imprimer', value: '12', trend: 'En attente', trendColor: 'text-brand-primary', icon: <Printer />, color: 'bg-purple-100 dark:bg-purple-900/30' },
  ],
  [UserRole.SERFE]: [
    { label: 'Stagiaires Placés', value: '142', trend: '+12 ce mois', trendColor: 'text-brand-success', icon: <Briefcase />, color: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Entreprises Partenaires', value: '54', trend: 'Actives', trendColor: 'text-brand-primary', icon: <Building2 />, color: 'bg-indigo-100 dark:bg-indigo-900/30' },
    { label: 'Conventions à Signer', value: '8', trend: 'Urgent', trendColor: 'text-brand-warning', icon: <FileCheck />, color: 'bg-orange-100 dark:bg-orange-900/30' },
  ],
  [UserRole.ENSEIGNANT]: [
    { label: 'Prochain Cours', value: '2nde C', trend: '14h00 - Salle 12', trendColor: 'text-brand-primary', icon: <CalendarDays />, color: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Notes en Attente', value: '2', trend: 'Devoirs non saisis', trendColor: 'text-brand-warning', icon: <ClipboardList />, color: 'bg-yellow-100 dark:bg-yellow-900/30' },
  ],
  [UserRole.PARENT]: [
    { label: 'Moyenne Générale', value: '14.5/20', trend: '+0.5', trendColor: 'text-brand-success', icon: <GraduationCap />, color: 'bg-green-100 dark:bg-green-900/30' },
    { label: 'Reste à Payer', value: '25.000 F', trend: 'Échéance 31/03', trendColor: 'text-brand-warning', icon: <Banknote />, color: 'bg-orange-100 dark:bg-orange-900/30' },
    { label: 'Absences', value: '2h', trend: 'Non justifiées', trendColor: 'text-brand-danger', icon: <CalendarDays />, color: 'bg-red-100 dark:bg-red-900/30' },
  ]
};