import { z } from 'zod';

// Schema d'inscription
export const inscriptionSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z
    .string()
    .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
    .regex(/[A-Z]/, 'Le mot de passe doit contenir une majuscule')
    .regex(/[a-z]/, 'Le mot de passe doit contenir une minuscule')
    .regex(/[0-9]/, 'Le mot de passe doit contenir un chiffre'),
  confirmPassword: z.string(),
  nom: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  prenom: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  cin: z.string().optional(),
  telephone: z.string().optional(),
  adresse: z.string().optional(),
  sexe: z.enum(['M', 'F', 'AUTRE']).optional(),
  date_naissance: z.string().optional(),
  consentement: z.boolean().refine(val => val === true, 'Vous devez accepter les conditions')
}).refine(data => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword']
});

// Schema de connexion
export const connexionSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Le mot de passe est requis')
});

// Schema informations patient
export const patientInfoSchema = z.object({
  nom: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  prenom: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  cin: z.string().optional(),
  telephone: z.string().optional(),
  adresse: z.string().optional(),
  sexe: z.enum(['M', 'F', 'AUTRE']).optional(),
  date_naissance: z.string().optional()
});

// Schema demande de bilan
export const demandeBilanSchema = z.object({
  medecin_prescripteur_nom: z.string().min(2, 'Le nom du médecin est requis'),
  medecin_prescripteur_adresse: z.string().optional(),
  type_calcul: z.string().optional(),
  composition_majeure: z.string().optional(),
  commentaire_patient: z.string().optional()
});

// Schema upload document
export const documentUploadSchema = z.object({
  file: z.instanceof(File).refine(file => {
    const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    return validTypes.includes(file.type);
  }, 'Type de fichier non autorisé (PDF, JPG, PNG uniquement)'),
  maxSize: z.number().default(10 * 1024 * 1024) // 10MB
});

// Schema rendez-vous
export const rendezVousSchema = z.object({
  date_rdv: z.string().refine(date => new Date(date) >= new Date(), 'La date ne peut pas être dans le passé'),
  heure_rdv: z.string(),
  commentaire_patient: z.string().optional()
});

// Schema modification mot de passe
export const resetPasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Le mot de passe actuel est requis'),
  newPassword: z
    .string()
    .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
    .regex(/[A-Z]/, 'Le mot de passe doit contenir une majuscule')
    .regex(/[a-z]/, 'Le mot de passe doit contenir une minuscule')
    .regex(/[0-9]/, 'Le mot de passe doit contenir un chiffre'),
  confirmNewPassword: z.string()
}).refine(data => data.newPassword === data.confirmNewPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmNewPassword']
});

// Types dérivés des schemas
export type InscriptionFormData = z.infer<typeof inscriptionSchema>;
export type ConnexionFormData = z.infer<typeof connexionSchema>;
export type PatientInfoFormData = z.infer<typeof patientInfoSchema>;
export type DemandeBilanFormData = z.infer<typeof demandeBilanSchema>;
export type RendezVousFormData = z.infer<typeof rendezVousSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
