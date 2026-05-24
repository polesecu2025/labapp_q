// Database types generated from Supabase schema
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          password_hash: string;
          role: 'PATIENT' | 'ADMIN_LABORATOIRE' | 'ADMIN_MEDECIN' | 'SUPER_ADMIN';
          is_active: boolean;
          is_email_verified: boolean;
          last_login_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          password_hash: string;
          role?: 'PATIENT' | 'ADMIN_LABORATOIRE' | 'ADMIN_MEDECIN' | 'SUPER_ADMIN';
          is_active?: boolean;
          is_email_verified?: boolean;
          last_login_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          password_hash?: string;
          role?: 'PATIENT' | 'ADMIN_LABORATOIRE' | 'ADMIN_MEDECIN' | 'SUPER_ADMIN';
          is_active?: boolean;
          is_email_verified?: boolean;
          last_login_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      patients: {
        Row: {
          id: string;
          user_id: string;
          nom: string;
          prenom: string;
          cin: string | null;
          telephone: string | null;
          adresse: string | null;
          sexe: 'M' | 'F' | 'AUTRE' | null;
          date_naissance: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          nom: string;
          prenom: string;
          cin?: string | null;
          telephone?: string | null;
          adresse?: string | null;
          sexe?: 'M' | 'F' | 'AUTRE' | null;
          date_naissance?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          nom?: string;
          prenom?: string;
          cin?: string | null;
          telephone?: string | null;
          adresse?: string | null;
          sexe?: 'M' | 'F' | 'AUTRE' | null;
          date_naissance?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      demandes_bilan: {
        Row: {
          id: string;
          patient_id: string;
          reference: string;
          status: string;
          medecin_prescripteur_nom: string | null;
          medecin_prescripteur_adresse: string | null;
          type_calcul: string | null;
          composition_majeure: string | null;
          commentaire_patient: string | null;
          commentaire_laboratoire: string | null;
          commentaire_medecin: string | null;
          bilan_pdf_url: string | null;
          signature_medecin_url: string | null;
          laboratoire_admin_id: string | null;
          medecin_validateur_id: string | null;
          created_at: string;
          updated_at: string;
          submitted_at: string | null;
          calcul_recu_at: string | null;
          dossier_valide_at: string | null;
          analyse_terminee_at: string | null;
          bilan_valide_at: string | null;
          resultat_pret_at: string | null;
        };
        Insert: {
          id?: string;
          patient_id: string;
          reference?: string;
          status?: string;
          medecin_prescripteur_nom?: string | null;
          medecin_prescripteur_adresse?: string | null;
          type_calcul?: string | null;
          composition_majeure?: string | null;
          commentaire_patient?: string | null;
          commentaire_laboratoire?: string | null;
          commentaire_medecin?: string | null;
          bilan_pdf_url?: string | null;
          signature_medecin_url?: string | null;
          laboratoire_admin_id?: string | null;
          medecin_validateur_id?: string | null;
          created_at?: string;
          updated_at?: string;
          submitted_at?: string | null;
          calcul_recu_at?: string | null;
          dossier_valide_at?: string | null;
          analyse_terminee_at?: string | null;
          bilan_valide_at?: string | null;
          resultat_pret_at?: string | null;
        };
        Update: {
          id?: string;
          patient_id?: string;
          reference?: string;
          status?: string;
          medecin_prescripteur_nom?: string | null;
          medecin_prescripteur_adresse?: string | null;
          type_calcul?: string | null;
          composition_majeure?: string | null;
          commentaire_patient?: string | null;
          commentaire_laboratoire?: string | null;
          commentaire_medecin?: string | null;
          bilan_pdf_url?: string | null;
          signature_medecin_url?: string | null;
          laboratoire_admin_id?: string | null;
          medecin_validateur_id?: string | null;
          created_at?: string;
          updated_at?: string;
          submitted_at?: string | null;
          calcul_recu_at?: string | null;
          dossier_valide_at?: string | null;
          analyse_terminee_at?: string | null;
          bilan_valide_at?: string | null;
          resultat_pret_at?: string | null;
        };
      };
      documents: {
        Row: {
          id: string;
          demande_id: string;
          type_document: string;
          file_name: string;
          file_url: string;
          mime_type: string;
          file_size: number | null;
          uploaded_by: string;
          storage_path: string;
          is_verified: boolean;
          verification_comment: string | null;
          verified_by: string | null;
          verified_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          demande_id: string;
          type_document: string;
          file_name: string;
          file_url: string;
          mime_type: string;
          file_size?: number | null;
          uploaded_by: string;
          storage_path: string;
          is_verified?: boolean;
          verification_comment?: string | null;
          verified_by?: string | null;
          verified_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          demande_id?: string;
          type_document?: string;
          file_name?: string;
          file_url?: string;
          mime_type?: string;
          file_size?: number | null;
          uploaded_by?: string;
          storage_path?: string;
          is_verified?: boolean;
          verification_comment?: string | null;
          verified_by?: string | null;
          verified_at?: string | null;
          created_at?: string;
        };
      };
      historique_statuts: {
        Row: {
          id: string;
          demande_id: string;
          ancien_statut: string;
          nouveau_statut: string;
          commentaire: string | null;
          changed_by: string;
          changed_by_role: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          demande_id: string;
          ancien_statut: string;
          nouveau_statut: string;
          commentaire?: string | null;
          changed_by: string;
          changed_by_role: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          demande_id?: string;
          ancien_statut?: string;
          nouveau_statut?: string;
          commentaire?: string | null;
          changed_by?: string;
          changed_by_role?: string;
          created_at?: string;
        };
      };
      disponibilites_medecin: {
        Row: {
          id: string;
          medecin_id: string;
          date_disponibilite: string;
          heure_debut: string;
          heure_fin: string;
          duree_creneau: number;
          is_disponible: boolean;
          is_jour_ferie: boolean;
          commentaire: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          medecin_id: string;
          date_disponibilite: string;
          heure_debut: string;
          heure_fin: string;
          duree_creneau?: number;
          is_disponible?: boolean;
          is_jour_ferie?: boolean;
          commentaire?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          medecin_id?: string;
          date_disponibilite?: string;
          heure_debut?: string;
          heure_fin?: string;
          duree_creneau?: number;
          is_disponible?: boolean;
          is_jour_ferie?: boolean;
          commentaire?: string | null;
          created_by?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      rendez_vous: {
        Row: {
          id: string;
          demande_id: string;
          patient_id: string;
          medecin_id: string | null;
          disponibilite_id: string | null;
          date_rdv: string;
          heure_rdv: string;
          statut: string;
          commentaire_patient: string | null;
          commentaire_medecin: string | null;
          rappel_envoye: boolean;
          rappel_envoye_at: string | null;
          created_at: string;
          updated_at: string;
          annule_at: string | null;
        };
        Insert: {
          id?: string;
          demande_id: string;
          patient_id: string;
          medecin_id?: string | null;
          disponibilite_id?: string | null;
          date_rdv: string;
          heure_rdv: string;
          statut?: string;
          commentaire_patient?: string | null;
          commentaire_medecin?: string | null;
          rappel_envoye?: boolean;
          rappel_envoye_at?: string | null;
          created_at?: string;
          updated_at?: string;
          annule_at?: string | null;
        };
        Update: {
          id?: string;
          demande_id?: string;
          patient_id?: string;
          medecin_id?: string | null;
          disponibilite_id?: string | null;
          date_rdv?: string;
          heure_rdv?: string;
          statut?: string;
          commentaire_patient?: string | null;
          commentaire_medecin?: string | null;
          rappel_envoye?: boolean;
          rappel_envoye_at?: string | null;
          created_at?: string;
          updated_at?: string;
          annule_at?: string | null;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          titre: string;
          message: string;
          type: string;
          categorie: string | null;
          demande_id: string | null;
          rdv_id: string | null;
          is_read: boolean;
          is_sent: boolean;
          sent_at: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          titre: string;
          message: string;
          type: string;
          categorie?: string | null;
          demande_id?: string | null;
          rdv_id?: string | null;
          is_read?: boolean;
          is_sent?: boolean;
          sent_at?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          titre?: string;
          message?: string;
          type?: string;
          categorie?: string | null;
          demande_id?: string | null;
          rdv_id?: string | null;
          is_read?: boolean;
          is_sent?: boolean;
          sent_at?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
      };
      logs_systeme: {
        Row: {
          id: string;
          user_id: string | null;
          action: string;
          entity_type: string | null;
          entity_id: string | null;
          description: string | null;
          ip_address: string | null;
          user_agent: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          action: string;
          entity_type?: string | null;
          entity_id?: string | null;
          description?: string | null;
          ip_address?: string | null;
          user_agent?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          action?: string;
          entity_type?: string | null;
          entity_id?: string | null;
          description?: string | null;
          ip_address?: string | null;
          user_agent?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
      };
      parametres_plateforme: {
        Row: {
          id: string;
          cle: string;
          valeur: string;
          description: string | null;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          cle: string;
          valeur: string;
          description?: string | null;
          updated_by?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          cle?: string;
          valeur?: string;
          description?: string | null;
          updated_by?: string | null;
          updated_at?: string;
        };
      };
    };
    Views: {
      vue_stats_generales: {
        Row: {
          total_demandes: number | null;
          demandes_en_cours: number | null;
          resultats_prets: number | null;
          bilans_recuperes: number | null;
          total_patients: number | null;
          rdv_a_venir: number | null;
        };
      };
      vue_dashboard_laboratoire: {
        Row: {
          mois: string | null;
          total_demandes: number | null;
          bilans_terminees: number | null;
          bilan_refuses: number | null;
          en_analyse: number | null;
        };
      };
      vue_repartition_type_calcul: {
        Row: {
          type_calcul: string | null;
          nombre: number | null;
          pourcentage: number | null;
        };
      };
      vue_repartition_demographique: {
        Row: {
          sexe: 'M' | 'F' | 'AUTRE' | null;
          tranche_age: string | null;
          nombre: number | null;
        };
      };
    };
  };
}
