# Plateforme de Gestion de Bilans de Lithiase

Plateforme médicale web complète pour la gestion des bilans de lithiase, développée avec les technologies modernes.

## 🏗️ Architecture

### Stack Technique

**Frontend:**
- Next.js 15 App Router
- TypeScript strict
- TailwindCSS
- shadcn/ui
- Zustand (state management)
- React Hook Form + Zod (form validation)
- TanStack Table (data tables)
- Recharts (graphiques)
- Lucide React (icônes)

**Backend:**
- Supabase (PostgreSQL + Auth + Storage + Realtime)
- Row Level Security (RLS) pour la sécurité des données

**Services externes:**
- Resend (notifications email)
- Firebase Cloud Messaging (push notifications)

## 📁 Structure du Projet

```
lithiase-platform/
├── database/
│   └── schema.sql              # Schéma PostgreSQL complet
├── src/
│   ├── app/                    # Routes Next.js
│   │   ├── auth/               # Authentification
│   │   ├── dashboard/          # Dashboard principal
│   │   ├── patient/            # Espace patient
│   │   ├── labo/               # Espace laboratoire
│   │   ├── medecin/            # Espace médecin
│   │   └── super-admin/        # Administration
│   ├── components/
│   │   ├── ui/                 # Composants UI réutilisables
│   │   ├── layout/             # Layouts (Sidebar, Navbar)
│   │   ├── forms/              # Composants formulaire
│   │   └── dashboard/          # Widgets dashboard
│   ├── hooks/                  # Hooks personnalisés
│   ├── lib/
│   │   ├── supabase.ts         # Client Supabase
│   │   ├── database.types.ts   # Types générés
│   │   └── store/              # Stores Zustand
│   ├── services/               # Services API
│   ├── types/                  # Types TypeScript
│   └── utils/                  # Fonctions utilitaires
├── package.json
└── README.md
```

## 🔐 Rôles Utilisateurs

1. **Patient** - Créer et suivre ses demandes de bilan
2. **Admin Laboratoire** - Gérer les analyses et dossiers
3. **Admin Médecin** - Valider les bilans et gérer les RDV
4. **Super Admin** - Administration complète de la plateforme

## 🔄 Workflow des Demandes

16 statuts possibles:
- BROUILLON → DEMANDE_ENVOYEE → CALCUL_EN_COURS_DE_LIVRAISON → CALCUL_RECU
- JUSTIFICATIFS_EN_VERIFICATION → DOSSIER_VALIDE / DOSSIER_INCOMPLET
- ANALYSE_EN_COURS → ANALYSE_TERMINEE → BILAN_EN_REDACTION
- EN_ATTENTE_VALIDATION_MEDECIN → BILAN_VALIDE / BILAN_REFUSE
- RESULTAT_PRET → RDV_PROGRAMME → BILAN_RECUPERE

## 🚀 Installation

### Prérequis
- Node.js 18+
- npm ou yarn
- Compte Supabase

### Configuration

1. Installer les dépendances:
```bash
npm install
```

2. Configurer les variables d'environnement:
```env
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_anon
VITE_RESEND_API_KEY=votre_cle_resend
VITE_FIREBASE_API_KEY=votre_cle_firebase
```

3. Exécuter le schéma SQL dans Supabase:
```bash
psql -h votre_host -U postgres -d postgres -f database/schema.sql
```

4. Démarrer le serveur de développement:
```bash
npm run dev
```

## 📊 Fonctionnalités

### Module Patient
- ✅ Inscription/Connexion sécurisée
- ✅ Création de demande multi-étapes
- ✅ Upload de documents (PDF, JPG, PNG)
- ✅ Suivi en temps réel de l'avancement
- ✅ Timeline visuelle du workflow
- ✅ Prise de rendez-vous en ligne
- ✅ Téléchargement du bilan PDF
- ✅ Notifications email et push

### Module Laboratoire
- ✅ Dashboard analytique complet
- ✅ Gestion des tickets/demandes
- ✅ Vérification des documents
- ✅ Suivi des analyses
- ✅ Upload des bilans PDF
- ✅ Export des données (PDF, Excel, CSV)
- ✅ Statistiques et graphiques

### Module Médecin
- ✅ Validation médicale des bilans
- ✅ Signature électronique
- ✅ Gestion du calendrier
- ✅ Gestion des disponibilités
- ✅ Vue des rendez-vous (jour/semaine/mois)
- ✅ Créneaux de 15 minutes maximum

### Module Super Admin
- ✅ Gestion des utilisateurs
- ✅ Gestion des rôles
- ✅ Consultation des logs
- ✅ Statistiques globales
- ✅ Paramètres de la plateforme

## 🔒 Sécurité

- HTTPS obligatoire
- Row Level Security (RLS) sur toutes les tables
- Validation frontend + backend
- Protection des uploads (taille, type)
- JWT Authentication
- Permissions RBAC strictes
- Logs système complets

## 📱 Responsive Design

La plateforme est entièrement responsive et compatible:
- Desktop (1920x1080+)
- Tablette (768x1024)
- Mobile (375x667)

## 🎨 Design System

Couleurs principales:
- Bleu médical: `#3B82F6`
- Succès: `#10B981`
- Attention: `#F59E0B`
- Danger: `#EF4444`
- Neutre: `#6B7280`

## 📈 Performance

- Lazy loading des composants
- Pagination des tables
- Optimisation des images
- Cache intelligent
- Requêtes SQL optimisées avec index
- Loading skeletons

## 🧪 Qualité de Code

- TypeScript strict (pas de `any`)
- Composants réutilisables
- Séparation logique/UI
- Documentation inline
- Gestion d'erreurs complète
- Loading states
- Empty states
- Toast notifications

## 📄 License

Propriétaire - Tous droits réservés

## 👥 Support

support@lithiase.fr

---

Développé avec ❤️ pour la santé
