import { ReactNode } from 'react';

// Rôles définis dans la section 2.1 (RBAC) du PDF
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN', // Niveau 1
  ADMIN_ECOLE = 'ADMIN_ECOLE', // Niveau 2A (Censeur, DE)
  DIRECTEUR = 'DIRECTEUR',     // Niveau 2B (Fondateur)
  COMPTABLE = 'COMPTABLE',     // Niveau 3A (Finance)
  EDUCATEUR = 'EDUCATEUR',     // Niveau 3B (Vie Scolaire)
  SERFE = 'SERFE',             // Niveau 3C (Relations Entreprises - Tech)
  ENSEIGNANT = 'ENSEIGNANT',   // Niveau 4A
  PARENT = 'PARENT'            // Niveau 4B
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  schoolName: string;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: ReactNode;
  path: string;
  badge?: number; // Pour les notifications (ex: 3 validations en attente)
}

export interface MenuSection {
  title?: string;
  items: MenuItem[];
}

export interface KPI {
  label: string;
  value: string;
  trend?: string; // ex: "+15%"
  trendColor?: 'text-brand-success' | 'text-brand-danger' | 'text-brand-warning' | 'text-brand-primary' | 'text-gray-500';
  icon: ReactNode;
  color: string;
}