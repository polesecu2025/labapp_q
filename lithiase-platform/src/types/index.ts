// ==================================================
// TYPES TYPESCRIPT - PLATEFORME LITHIASE
// ==================================================

// Rôles utilisateurs
export type RoleUtilisateur = 
  | 'PATIENT' 
  | 'ADMIN_LABORATOIRE' 
  | 'ADMIN_MEDECIN' 
  | 'SUPER_ADMIN';

// Statuts workflow des demandes
export type StatutDemande =
  | 'BROUILLON'
  | 'DEMANDE_ENVOYEE'
  | 'CALCUL_EN_COURS_DE_LIVRAISON'
  | 'CALCUL_RECU'
  | 'JUSTIFICATIFS_EN_VERIFICATION'
  | 'DOSSIER_INCOMPLET'
  | 'DOSSIER_VALIDE'
  | 'ANALYSE_EN_COURS'
  | 'ANALYSE_TERMINEE'
  | 'BILAN_EN_REDACTION'
  | 'EN_ATTENTE_VALIDATION_MEDECIN'
  | 'BILAN_REFUSE'
  | 'BILAN_VALIDE'
  | 'RESULTAT_PRET'
  | 'RDV_PROGRAMME'
  | 'BILAN_RECUPERE';

// Types de documents
export type TypeDocument =
  | 'PIECE_IDENTITE'
  | 'ORDONNANCE'
  | 'RAPPORT_MEDICAL'
  | 'IMAGE_CALCUL'
  | 'AUTRE_DOCUMENT';

// Types de notifications
export type TypeNotification = 'EMAIL' | 'PUSH';

// Statuts rendez-vous
export type StatutRdv =
  | 'PROGRAMME'
  | 'CONFIRME'
  | 'ANNULE'
  | 'TERMINE'
  | 'NO_SHOW';

// ==================================================
// TYPES UTILISATEURS
// ==================================================

export interface User {
  id: string;
  email: string;
  role: RoleUtilisateur;
  is_active: boolean;
  is_email_verified: boolean;
  last_login_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Patient {
  id: string;
  user_id: string;
  nom: string;
  prenom: string;
  cin?: string;
  telephone?: string;
  adresse?: string;
  sexe?: 'M' | 'F' | 'AUTRE';
  date_naissance?: string;
  created_at: string;
  updated_at: string;
}

export interface PatientWithUser extends Patient {
  user: User;
}

// ==================================================
// TYPES DEMANDES DE BILAN
// ==================================================

export interface DemandeBilan {
  id: string;
  patient_id: string;
  reference: string;
  status: StatutDemande;
  medecin_prescripteur_nom?: string;
  medecin_prescripteur_adresse?: string;
  type_calcul?: string;
  composition_majeure?: string;
  commentaire_patient?: string;
  commentaire_laboratoire?: string;
  commentaire_medecin?: string;
  bilan_pdf_url?: string;
  signature_medecin_url?: string;
  laboratoire_admin_id?: string;
  medecin_validateur_id?: string;
  created_at: string;
  updated_at: string;
  submitted_at?: string;
  calcul_recu_at?: string;
  dossier_valide_at?: string;
  analyse_terminee_at?: string;
  bilan_valide_at?: string;
  resultat_pret_at?: string;
}

export interface DemandeBilanWithDetails extends DemandeBilan {
  patient?: Patient;
  documents?: Document[];
  historique?: HistoriqueStatut[];
  rendez_vous?: RendezVous;
}

// ==================================================
// TYPES DOCUMENTS
// ==================================================

export interface Document {
  id: string;
  demande_id: string;
  type_document: TypeDocument;
  file_name: string;
  file_url: string;
  mime_type: string;
  file_size?: number;
  uploaded_by: string;
  storage_path: string;
  is_verified: boolean;
  verification_comment?: string;
  verified_by?: string;
  verified_at?: string;
  created_at: string;
}

// ==================================================
// TYPES HISTORIQUE STATUTS
// ==================================================

export interface HistoriqueStatut {
  id: string;
  demande_id: string;
  ancien_statut: StatutDemande;
  nouveau_statut: StatutDemande;
  commentaire?: string;
  changed_by: string;
  changed_by_role: RoleUtilisateur;
  created_at: string;
}

// ==================================================
// TYPES RENDEZ-VOUS
// ==================================================

export interface RendezVous {
  id: string;
  demande_id: string;
  patient_id: string;
  medecin_id?: string;
  disponibilite_id?: string;
  date_rdv: string;
  heure_rdv: string;
  statut: StatutRdv;
  commentaire_patient?: string;
  commentaire_medecin?: string;
  rappel_envoye: boolean;
  rappel_envoye_at?: string;
  created_at: string;
  updated_at: string;
  annule_at?: string;
}

export interface RendezVousWithDetails extends RendezVous {
  patient?: Patient;
  medecin?: User;
  demande?: DemandeBilan;
}

// ==================================================
// TYPES DISPONIBILITÉS MÉDECIN
// ==================================================

export interface DisponibiliteMedecin {
  id: string;
  medecin_id: string;
  date_disponibilite: string;
  heure_debut: string;
  heure_fin: string;
  duree_creneau: number;
  is_disponible: boolean;
  is_jour_ferie: boolean;
  commentaire?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// ==================================================
// TYPES NOTIFICATIONS
// ==================================================

export interface Notification {
  id: string;
  user_id: string;
  titre: string;
  message: string;
  type: TypeNotification;
  categorie?: string;
  demande_id?: string;
  rdv_id?: string;
  is_read: boolean;
  is_sent: boolean;
  sent_at?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

// ==================================================
// TYPES LOGS SYSTÈME
// ==================================================

export interface LogSysteme {
  id: string;
  user_id?: string;
  action: string;
  entity_type?: string;
  entity_id?: string;
  description?: string;
  ip_address?: string;
  user_agent?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

// ==================================================
// TYPES PARAMÈTRES PLATEFORME
// ==================================================

export interface ParametrePlateforme {
  id: string;
  cle: string;
  valeur: string;
  description?: string;
  updated_by?: string;
  updated_at: string;
}

// ==================================================
// TYPES DASHBOARD & ANALYTICS
// ==================================================

export interface StatsGenerales {
  total_demandes: number;
  demandes_en_cours: number;
  resultats_prets: number;
  bilans_recuperes: number;
  total_patients: number;
  rdv_a_venir: number;
}

export interface DashboardLaboratoireRow {
  mois: string;
  total_demandes: number;
  bilans_terminees: number;
  bilan_refuses: number;
  en_analyse: number;
}

export interface RepartitionTypeCalcul {
  type_calcul: string;
  nombre: number;
  pourcentage: number;
}

export interface RepartitionDemographique {
  sexe: 'M' | 'F' | 'AUTRE';
  tranche_age: string;
  nombre: number;
}

// ==================================================
// TYPES FORMULAIRES
// ==================================================

export interface FormulaireInscription {
  email: string;
  password: string;
  confirmPassword: string;
  nom: string;
  prenom: string;
  cin?: string;
  telephone?: string;
  adresse?: string;
  sexe?: 'M' | 'F' | 'AUTRE';
  date_naissance?: string;
  consentement: boolean;
}

export interface FormulaireConnexion {
  email: string;
  password: string;
}

export interface FormulairePatientInfo {
  nom: string;
  prenom: string;
  cin?: string;
  telephone?: string;
  adresse?: string;
  sexe?: 'M' | 'F' | 'AUTRE';
  date_naissance?: string;
}

export interface FormulaireDemandeBilan {
  medecin_prescripteur_nom: string;
  medecin_prescripteur_adresse?: string;
  type_calcul?: string;
  composition_majeure?: string;
  commentaire_patient?: string;
}

// ==================================================
// TYPES UPLOAD FICHIERS
// ==================================================

export interface FileUpload {
  file: File;
  preview?: string;
  progress: number;
  error?: string;
  uploaded: boolean;
}

export interface DocumentUploadData {
  type_document: TypeDocument;
  files: FileUpload[];
}

// ==================================================
// TYPES COMPOSANTS UI
// ==================================================

export interface TimelineItem {
  status: StatutDemande;
  label: string;
  date?: string;
  completed: boolean;
  current: boolean;
  comment?: string;
}

export interface KpiCard {
  title: string;
  value: number | string;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
}

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (item: T) => React.ReactNode;
}

// ==================================================
// TYPES API RESPONSE
// ==================================================

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ==================================================
// TYPES CALENDRIER
// ==================================================

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  extendedProps?: {
    patient?: Patient;
    demande?: DemandeBilan;
    statut?: StatutRdv;
  };
}

export interface CalendarSlot {
  date: string;
  heure: string;
  disponible: boolean;
  reserve?: RendezVous;
}

// ==================================================
// WORKFLOW CONFIGURATION
// ==================================================

export interface WorkflowConfig {
  status: StatutDemande;
  label: string;
  description: string;
  color: string;
  icon: string;
  allowedRoles: RoleUtilisateur[];
  nextStatuses: StatutDemande[];
}

export const WORKFLOW_CONFIG: WorkflowConfig[] = [
  {
    status: 'BROUILLON',
    label: 'Brouillon',
    description: 'Demande en cours de création',
    color: '#6B7280',
    icon: 'file-text',
    allowedRoles: ['PATIENT'],
    nextStatuses: ['DEMANDE_ENVOYEE']
  },
  {
    status: 'DEMANDE_ENVOYEE',
    label: 'Demande envoyée',
    description: 'Demande soumise au laboratoire',
    color: '#3B82F6',
    icon: 'send',
    allowedRoles: ['PATIENT', 'ADMIN_LABORATOIRE'],
    nextStatuses: ['CALCUL_EN_COURS_DE_LIVRAISON']
  },
  {
    status: 'CALCUL_EN_COURS_DE_LIVRAISON',
    label: 'Calcul en livraison',
    description: 'En attente de réception du calcul',
    color: '#8B5CF6',
    icon: 'truck',
    allowedRoles: ['ADMIN_LABORATOIRE'],
    nextStatuses: ['CALCUL_RECU']
  },
  {
    status: 'CALCUL_RECU',
    label: 'Calcul reçu',
    description: 'Le calcul a été reçu par le laboratoire',
    color: '#10B981',
    icon: 'check-circle',
    allowedRoles: ['ADMIN_LABORATOIRE'],
    nextStatuses: ['JUSTIFICATIFS_EN_VERIFICATION']
  },
  {
    status: 'JUSTIFICATIFS_EN_VERIFICATION',
    label: 'Vérification documents',
    description: 'Documents en cours de vérification',
    color: '#F59E0B',
    icon: 'search',
    allowedRoles: ['ADMIN_LABORATOIRE'],
    nextStatuses: ['DOSSIER_VALIDE', 'DOSSIER_INCOMPLET']
  },
  {
    status: 'DOSSIER_INCOMPLET',
    label: 'Dossier incomplet',
    description: 'Documents manquants ou invalides',
    color: '#EF4444',
    icon: 'alert-circle',
    allowedRoles: ['ADMIN_LABORATOIRE', 'PATIENT'],
    nextStatuses: ['JUSTIFICATIFS_EN_VERIFICATION']
  },
  {
    status: 'DOSSIER_VALIDE',
    label: 'Dossier validé',
    description: 'Dossier complet et validé',
    color: '#10B981',
    icon: 'check-square',
    allowedRoles: ['ADMIN_LABORATOIRE'],
    nextStatuses: ['ANALYSE_EN_COURS']
  },
  {
    status: 'ANALYSE_EN_COURS',
    label: 'Analyse en cours',
    description: 'Analyse du calcul en laboratoire',
    color: '#3B82F6',
    icon: 'microscope',
    allowedRoles: ['ADMIN_LABORATOIRE'],
    nextStatuses: ['ANALYSE_TERMINEE']
  },
  {
    status: 'ANALYSE_TERMINEE',
    label: 'Analyse terminée',
    description: 'Analyse complétée',
    color: '#10B981',
    icon: 'check',
    allowedRoles: ['ADMIN_LABORATOIRE'],
    nextStatuses: ['BILAN_EN_REDACTION']
  },
  {
    status: 'BILAN_EN_REDACTION',
    label: 'Bilan en rédaction',
    description: 'Rédaction du rapport médical',
    color: '#8B5CF6',
    icon: 'edit',
    allowedRoles: ['ADMIN_LABORATOIRE'],
    nextStatuses: ['EN_ATTENTE_VALIDATION_MEDECIN']
  },
  {
    status: 'EN_ATTENTE_VALIDATION_MEDECIN',
    label: 'Validation médecin',
    description: 'En attente de validation médicale',
    color: '#F59E0B',
    icon: 'user-check',
    allowedRoles: ['ADMIN_LABORATOIRE', 'ADMIN_MEDECIN'],
    nextStatuses: ['BILAN_VALIDE', 'BILAN_REFUSE']
  },
  {
    status: 'BILAN_REFUSE',
    label: 'Bilan refusé',
    description: 'Bilan refusé par le médecin',
    color: '#EF4444',
    icon: 'x-circle',
    allowedRoles: ['ADMIN_MEDECIN'],
    nextStatuses: ['BILAN_EN_REDACTION']
  },
  {
    status: 'BILAN_VALIDE',
    label: 'Bilan validé',
    description: 'Bilan validé par le médecin',
    color: '#10B981',
    icon: 'award',
    allowedRoles: ['ADMIN_MEDECIN'],
    nextStatuses: ['RESULTAT_PRET']
  },
  {
    status: 'RESULTAT_PRET',
    label: 'Résultat prêt',
    description: 'Résultat disponible pour le patient',
    color: '#3B82F6',
    icon: 'download',
    allowedRoles: ['PATIENT', 'ADMIN_LABORATOIRE'],
    nextStatuses: ['RDV_PROGRAMME']
  },
  {
    status: 'RDV_PROGRAMME',
    label: 'RDV programmé',
    description: 'Rendez-vous de retrait planifié',
    color: '#8B5CF6',
    icon: 'calendar',
    allowedRoles: ['PATIENT', 'ADMIN_MEDECIN'],
    nextStatuses: ['BILAN_RECUPERE']
  },
  {
    status: 'BILAN_RECUPERE',
    label: 'Bilan récupéré',
    description: 'Bilan récupéré par le patient',
    color: '#10B981',
    icon: 'check',
    allowedRoles: ['ADMIN_LABORATOIRE', 'ADMIN_MEDECIN'],
    nextStatuses: []
  }
];

// Helper functions
export const getStatusColor = (status: StatutDemande): string => {
  const config = WORKFLOW_CONFIG.find(c => c.status === status);
  return config?.color || '#6B7280';
};

export const getStatusLabel = (status: StatutDemande): string => {
  const config = WORKFLOW_CONFIG.find(c => c.status === status);
  return config?.label || status;
};

export const canTransitionTo = (
  fromStatus: StatutDemande,
  toStatus: StatutDemande,
  role: RoleUtilisateur
): boolean => {
  const config = WORKFLOW_CONFIG.find(c => c.status === fromStatus);
  if (!config) return false;
  
  if (!config.allowedRoles.includes(role)) return false;
  
  return config.nextStatuses.includes(toStatus);
};
