-- ==================================================
-- SCHÉMA PostgreSQL COMPLET - PLATEFORME LITHIASE
-- ==================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==================================================
-- ENUMS - STATUTS WORKFLOW
-- ==================================================

CREATE TYPE statut_demande AS ENUM (
    'BROUILLON',
    'DEMANDE_ENVOYEE',
    'CALCUL_EN_COURS_DE_LIVRAISON',
    'CALCUL_RECU',
    'JUSTIFICATIFS_EN_VERIFICATION',
    'DOSSIER_INCOMPLET',
    'DOSSIER_VALIDE',
    'ANALYSE_EN_COURS',
    'ANALYSE_TERMINEE',
    'BILAN_EN_REDACTION',
    'EN_ATTENTE_VALIDATION_MEDECIN',
    'BILAN_REFUSE',
    'BILAN_VALIDE',
    'RESULTAT_PRET',
    'RDV_PROGRAMME',
    'BILAN_RECUPERE'
);

CREATE TYPE role_utilisateur AS ENUM (
    'PATIENT',
    'ADMIN_LABORATOIRE',
    'ADMIN_MEDECIN',
    'SUPER_ADMIN'
);

CREATE TYPE type_document AS ENUM (
    'PIECE_IDENTITE',
    'ORDONNANCE',
    'RAPPORT_MEDICAL',
    'IMAGE_CALCUL',
    'AUTRE_DOCUMENT'
);

CREATE TYPE type_notification AS ENUM (
    'EMAIL',
    'PUSH'
);

CREATE TYPE statut_rdv AS ENUM (
    'PROGRAMME',
    'CONFIRME',
    'ANNULE',
    'TERMINE',
    'NO_SHOW'
);

-- ==================================================
-- TABLE USERS - Utilisateurs de la plateforme
-- ==================================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role role_utilisateur NOT NULL DEFAULT 'PATIENT',
    is_active BOOLEAN DEFAULT true,
    is_email_verified BOOLEAN DEFAULT false,
    last_login_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_active ON users(is_active);

-- ==================================================
-- TABLE PATIENTS - Informations patients
-- ==================================================

CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    cin VARCHAR(50),
    telephone VARCHAR(20),
    adresse TEXT,
    sexe VARCHAR(10) CHECK (sexe IN ('M', 'F', 'AUTRE')),
    date_naissance DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_patients_user_id ON patients(user_id);
CREATE INDEX idx_patients_nom ON patients(nom);
CREATE INDEX idx_patients_cin ON patients(cin);

-- ==================================================
-- TABLE DEMANDES_BILAN - Demandes de bilans
-- ==================================================

CREATE TABLE demandes_bilan (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    reference VARCHAR(20) UNIQUE NOT NULL,
    status statut_demande NOT NULL DEFAULT 'BROUILLON',
    medecin_prescripteur_nom VARCHAR(200),
    medecin_prescripteur_adresse TEXT,
    type_calcul VARCHAR(100),
    composition_majeure VARCHAR(100),
    commentaire_patient TEXT,
    commentaire_laboratoire TEXT,
    commentaire_medecin TEXT,
    bilan_pdf_url TEXT,
    signature_medecin_url TEXT,
    laboratoire_admin_id UUID REFERENCES users(id),
    medecin_validateur_id UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    submitted_at TIMESTAMP WITH TIME ZONE,
    calcul_recu_at TIMESTAMP WITH TIME ZONE,
    dossier_valide_at TIMESTAMP WITH TIME ZONE,
    analyse_terminee_at TIMESTAMP WITH TIME ZONE,
    bilan_valide_at TIMESTAMP WITH TIME ZONE,
    resultat_pret_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_demandes_patient_id ON demandes_bilan(patient_id);
CREATE INDEX idx_demandes_reference ON demandes_bilan(reference);
CREATE INDEX idx_demandes_status ON demandes_bilan(status);
CREATE INDEX idx_demandes_created_at ON demandes_bilan(created_at);
CREATE INDEX idx_demandes_labo_admin ON demandes_bilan(laboratoire_admin_id);
CREATE INDEX idx_demandes_medecin_validateur ON demandes_bilan(medecin_validateur_id);

-- ==================================================
-- TABLE DOCUMENTS - Documents uploadés
-- ==================================================

CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    demande_id UUID NOT NULL REFERENCES demandes_bilan(id) ON DELETE CASCADE,
    type_document type_document NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    file_size BIGINT,
    uploaded_by UUID NOT NULL REFERENCES users(id),
    storage_path TEXT NOT NULL,
    is_verified BOOLEAN DEFAULT false,
    verification_comment TEXT,
    verified_by UUID REFERENCES users(id),
    verified_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_documents_demande_id ON documents(demande_id);
CREATE INDEX idx_documents_type ON documents(type_document);
CREATE INDEX idx_documents_uploaded_by ON documents(uploaded_by);
CREATE INDEX idx_documents_verified ON documents(is_verified);

-- ==================================================
-- TABLE HISTORIQUE_STATUTS - Historique des changements de statut
-- ==================================================

CREATE TABLE historique_statuts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    demande_id UUID NOT NULL REFERENCES demandes_bilan(id) ON DELETE CASCADE,
    ancien_statut statut_demande NOT NULL,
    nouveau_statut statut_demande NOT NULL,
    commentaire TEXT,
    changed_by UUID NOT NULL REFERENCES users(id),
    changed_by_role role_utilisateur NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_historique_demande_id ON historique_statuts(demande_id);
CREATE INDEX idx_historique_created_at ON historique_statuts(created_at);
CREATE INDEX idx_historique_changed_by ON historique_statuts(changed_by);

-- ==================================================
-- TABLE DISPONIBILITES_MEDECIN - Disponibilités médecins
-- ==================================================

CREATE TABLE disponibilites_medecin (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    medecin_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date_disponibilite DATE NOT NULL,
    heure_debut TIME NOT NULL,
    heure_fin TIME NOT NULL,
    duree_creneau INTEGER DEFAULT 15,
    is_disponible BOOLEAN DEFAULT true,
    is_jour_ferie BOOLEAN DEFAULT false,
    commentaire VARCHAR(255),
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT chk_heures CHECK (heure_debut < heure_fin)
);

CREATE INDEX idx_disponibilites_medecin_id ON disponibilites_medecin(medecin_id);
CREATE INDEX idx_disponibilites_date ON disponibilites_medecin(date_disponibilite);
CREATE INDEX idx_disponibilites_dispo ON disponibilites_medecin(is_disponible);

-- ==================================================
-- TABLE RENDEZ_VOUS - Rendez-vous patients
-- ==================================================

CREATE TABLE rendez_vous (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    demande_id UUID NOT NULL REFERENCES demandes_bilan(id) ON DELETE CASCADE,
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    medecin_id UUID REFERENCES users(id),
    disponibilite_id UUID REFERENCES disponibilites_medecin(id) ON DELETE SET NULL,
    date_rdv DATE NOT NULL,
    heure_rdv TIME NOT NULL,
    statut statut_rdv NOT NULL DEFAULT 'PROGRAMME',
    commentaire_patient TEXT,
    commentaire_medecin TEXT,
    rappel_envoye BOOLEAN DEFAULT false,
    rappel_envoye_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    annule_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT unique_creneau UNIQUE (date_rdv, heure_rdv)
);

CREATE INDEX idx_rdv_demande_id ON rendez_vous(demande_id);
CREATE INDEX idx_rdv_patient_id ON rendez_vous(patient_id);
CREATE INDEX idx_rdv_medecin_id ON rendez_vous(medecin_id);
CREATE INDEX idx_rdv_date ON rendez_vous(date_rdv);
CREATE INDEX idx_rdv_statut ON rendez_vous(statut);

-- ==================================================
-- TABLE NOTIFICATIONS - Notifications utilisateurs
-- ==================================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    titre VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type type_notification NOT NULL,
    categorie VARCHAR(100),
    demande_id UUID REFERENCES demandes_bilan(id) ON DELETE SET NULL,
    rdv_id UUID REFERENCES rendez_vous(id) ON DELETE SET NULL,
    is_read BOOLEAN DEFAULT false,
    is_sent BOOLEAN DEFAULT false,
    sent_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);
CREATE INDEX idx_notifications_categorie ON notifications(categorie);

-- ==================================================
-- TABLE LOGS_SYSTEME - Logs système pour Super Admin
-- ==================================================

CREATE TABLE logs_systeme (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    description TEXT,
    ip_address INET,
    user_agent TEXT,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_logs_user_id ON logs_systeme(user_id);
CREATE INDEX idx_logs_action ON logs_systeme(action);
CREATE INDEX idx_logs_entity ON logs_systeme(entity_type, entity_id);
CREATE INDEX idx_logs_created_at ON logs_systeme(created_at);

-- ==================================================
-- TABLE PARAMETRES_PLATEFORME - Paramètres globaux
-- ==================================================

CREATE TABLE parametres_plateforme (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cle VARCHAR(100) UNIQUE NOT NULL,
    valeur TEXT NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES users(id),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_parametres_cle ON parametres_plateforme(cle);

-- ==================================================
-- FONCTIONS UTILITAIRES
-- ==================================================

-- Fonction pour générer référence unique
CREATE OR REPLACE FUNCTION generer_reference_demande()
RETURNS TRIGGER AS $$
DECLARE
    annee INTEGER;
    sequence_num INTEGER;
    nouvelle_ref VARCHAR(20);
BEGIN
    annee := EXTRACT(YEAR FROM NEW.created_at);
    
    SELECT COALESCE(MAX(
        CAST(SUBSTRING(reference FROM 'LTH-' || annee || '-(\d+)' AS INTEGER))
    ), 0) + 1 INTO sequence_num
    FROM demandes_bilan
    WHERE reference LIKE 'LTH-' || annee || '-%';
    
    nouvelle_ref := 'LTH-' || annee || '-' || LPAD(sequence_num::TEXT, 6, '0');
    NEW.reference := nouvelle_ref;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour générer référence automatiquement
CREATE TRIGGER trg_generer_reference
    BEFORE INSERT ON demandes_bilan
    FOR EACH ROW
    WHEN (NEW.reference IS NULL)
    EXECUTE FUNCTION generer_reference_demande();

-- Fonction pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers updated_at
CREATE TRIGGER trg_update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_update_patients_updated_at
    BEFORE UPDATE ON patients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_update_demandes_updated_at
    BEFORE UPDATE ON demandes_bilan
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_update_disponibilites_updated_at
    BEFORE UPDATE ON disponibilites_medecin
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_update_rdv_updated_at
    BEFORE UPDATE ON rendez_vous
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_update_parametres_updated_at
    BEFORE UPDATE ON parametres_plateforme
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Fonction pour créer historique statut
CREATE OR REPLACE FUNCTION creer_historique_statut()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        INSERT INTO historique_statuts (
            demande_id,
            ancien_statut,
            nouveau_statut,
            commentaire,
            changed_by,
            changed_by_role
        ) VALUES (
            NEW.id,
            OLD.status,
            NEW.status,
            NEW.commentaire_laboratoire,
            NEW.laboratoire_admin_id,
            'ADMIN_LABORATOIRE'
        );
        
        CASE NEW.status
            WHEN 'CALCUL_RECU' THEN
                NEW.calcul_recu_at := NOW();
            WHEN 'DOSSIER_VALIDE' THEN
                NEW.dossier_valide_at := NOW();
            WHEN 'ANALYSE_TERMINEE' THEN
                NEW.analyse_terminee_at := NOW();
            WHEN 'BILAN_VALIDE' THEN
                NEW.bilan_valide_at := NOW();
            WHEN 'RESULTAT_PRET' THEN
                NEW.resultat_pret_at := NOW();
            ELSE
        END CASE;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour historique statuts
CREATE TRIGGER trg_historique_statut
    AFTER UPDATE ON demandes_bilan
    FOR EACH ROW
    EXECUTE FUNCTION creer_historique_statut();

-- Fonction pour vérifier disponibilité créneau RDV
CREATE OR REPLACE FUNCTION verifier_disponibilite_rdv()
RETURNS TRIGGER AS $$
DECLARE
    conflit_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO conflit_count
    FROM rendez_vous
    WHERE date_rdv = NEW.date_rdv
      AND heure_rdv = NEW.heure_rdv
      AND statut != 'ANNULE';
    
    IF conflit_count > 0 THEN
        RAISE EXCEPTION 'Ce créneau horaire est déjà réservé';
    END IF;
    
    IF NOT EXISTS (
        SELECT 1 FROM disponibilites_medecin
        WHERE medecin_id = NEW.medecin_id
          AND date_disponibilite = NEW.date_rdv
          AND heure_debut <= NEW.heure_rdv
          AND heure_fin > NEW.heure_rdv
          AND is_disponible = true
    ) THEN
        RAISE EXCEPTION 'Ce créneau n''est pas dans les disponibilités du médecin';
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour vérifier disponibilité RDV
CREATE TRIGGER trg_verifier_disponibilite_rdv
    BEFORE INSERT OR UPDATE ON rendez_vous
    FOR EACH ROW
    EXECUTE FUNCTION verifier_disponibilite_rdv();

-- ==================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE demandes_bilan ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE historique_statuts ENABLE ROW LEVEL SECURITY;
ALTER TABLE disponibilites_medecin ENABLE ROW LEVEL SECURITY;
ALTER TABLE rendez_vous ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE logs_systeme ENABLE ROW LEVEL SECURITY;
ALTER TABLE parametres_plateforme ENABLE ROW LEVEL SECURITY;

-- POLICIES USERS
CREATE POLICY users_see_own_profile ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY users_update_own_profile ON users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY admins_see_all_users ON users
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role IN ('ADMIN_LABORATOIRE', 'ADMIN_MEDECIN', 'SUPER_ADMIN')
        )
    );

-- POLICIES PATIENTS
CREATE POLICY patients_see_own_data ON patients
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY patients_create_own_profile ON patients
    FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY patients_update_own_profile ON patients
    FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY admins_see_all_patients ON patients
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role IN ('ADMIN_LABORATOIRE', 'ADMIN_MEDECIN', 'SUPER_ADMIN')
        )
    );

-- POLICIES DEMANDES_BILAN
CREATE POLICY patients_see_own_demandes ON demandes_bilan
    FOR SELECT USING (patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid()));

CREATE POLICY patients_create_demandes ON demandes_bilan
    FOR INSERT WITH CHECK (patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid()));

CREATE POLICY patients_update_own_draft_demandes ON demandes_bilan
    FOR UPDATE USING (
        patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid())
        AND status = 'BROUILLON'
    );

CREATE POLICY labo_admin_see_all_demandes ON demandes_bilan
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_LABORATOIRE'
        )
    );

CREATE POLICY labo_admin_update_demandes ON demandes_bilan
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_LABORATOIRE'
        )
    );

CREATE POLICY medecin_admin_see_demandes ON demandes_bilan
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_MEDECIN'
        )
    );

CREATE POLICY medecin_admin_validate_demandes ON demandes_bilan
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_MEDECIN'
        )
    );

CREATE POLICY super_admin_see_all_demandes ON demandes_bilan
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'SUPER_ADMIN'
        )
    );

-- POLICIES DOCUMENTS
CREATE POLICY patients_see_own_documents ON documents
    FOR SELECT USING (
        demande_id IN (
            SELECT id FROM demandes_bilan 
            WHERE patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid())
        )
    );

CREATE POLICY patients_upload_documents ON documents
    FOR INSERT WITH CHECK (
        uploaded_by = auth.uid()
        AND demande_id IN (
            SELECT id FROM demandes_bilan 
            WHERE patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid())
        )
    );

CREATE POLICY labo_admin_see_all_documents ON documents
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_LABORATOIRE'
        )
    );

CREATE POLICY labo_admin_verify_documents ON documents
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_LABORATOIRE'
        )
    );

-- POLICIES HISTORIQUE_STATUTS
CREATE POLICY patients_see_own_historique ON historique_statuts
    FOR SELECT USING (
        demande_id IN (
            SELECT id FROM demandes_bilan 
            WHERE patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid())
        )
    );

CREATE POLICY admins_see_all_historique ON historique_statuts
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role IN ('ADMIN_LABORATOIRE', 'ADMIN_MEDECIN', 'SUPER_ADMIN')
        )
    );

-- POLICIES RENDEZ_VOUS
CREATE POLICY patients_see_own_rdv ON rendez_vous
    FOR SELECT USING (patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid()));

CREATE POLICY patients_create_rdv ON rendez_vous
    FOR INSERT WITH CHECK (patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid()));

CREATE POLICY patients_cancel_rdv ON rendez_vous
    FOR UPDATE USING (patient_id IN (SELECT id FROM patients WHERE user_id = auth.uid()));

CREATE POLICY medecin_see_all_rdv ON rendez_vous
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_MEDECIN'
        )
    );

CREATE POLICY medecin_update_rdv ON rendez_vous
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_MEDECIN'
        )
    );

-- POLICIES NOTIFICATIONS
CREATE POLICY users_see_own_notifications ON notifications
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY users_update_own_notifications ON notifications
    FOR UPDATE USING (user_id = auth.uid());

-- POLICIES DISPONIBILITES_MEDECIN
CREATE POLICY all_see_disponibilites ON disponibilites_medecin
    FOR SELECT USING (true);

CREATE POLICY medecin_manage_disponibilites ON disponibilites_medecin
    FOR ALL USING (
        medecin_id = auth.uid()
        OR EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'ADMIN_MEDECIN'
        )
    );

-- POLICIES LOGS_SYSTEME
CREATE POLICY super_admin_see_logs ON logs_systeme
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'SUPER_ADMIN'
        )
    );

-- POLICIES PARAMETRES_PLATEFORME
CREATE POLICY super_admin_manage_parametres ON parametres_plateforme
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users u 
            WHERE u.id = auth.uid() 
            AND u.role = 'SUPER_ADMIN'
        )
    );

-- ==================================================
-- DONNÉES INITIALES
-- ==================================================

INSERT INTO parametres_plateforme (cle, valeur, description) VALUES
    ('plateforme_nom', 'Plateforme Lithiase', 'Nom de la plateforme'),
    ('support_email', 'support@lithiase.fr', 'Email support'),
    ('max_file_size_mb', '10', 'Taille max fichier en MB'),
    ('allowed_file_types', 'pdf,jpg,jpeg,png', 'Types de fichiers autorisés'),
    ('rdv_slot_duration_minutes', '15', 'Durée créneau RDV en minutes');

-- ==================================================
-- VUES UTILES
-- ==================================================

CREATE VIEW vue_stats_generales AS
SELECT
    (SELECT COUNT(*) FROM demandes_bilan) as total_demandes,
    (SELECT COUNT(*) FROM demandes_bilan WHERE status IN ('ANALYSE_EN_COURS', 'BILAN_EN_REDACTION', 'EN_ATTENTE_VALIDATION_MEDECIN')) as demandes_en_cours,
    (SELECT COUNT(*) FROM demandes_bilan WHERE status = 'RESULTAT_PRET') as resultats_prets,
    (SELECT COUNT(*) FROM demandes_bilan WHERE status = 'BILAN_RECUPERE') as bilans_recuperes,
    (SELECT COUNT(*) FROM patients) as total_patients,
    (SELECT COUNT(*) FROM rendez_vous WHERE statut = 'PROGRAMME') as rdv_a_venir;

CREATE VIEW vue_dashboard_laboratoire AS
SELECT
    DATE_TRUNC('month', created_at) as mois,
    COUNT(*) as total_demandes,
    COUNT(*) FILTER (WHERE status = 'BILAN_RECUPERE') as bilans_terminees,
    COUNT(*) FILTER (WHERE status = 'BILAN_REFUSE') as bilan_refuses,
    COUNT(*) FILTER (WHERE status IN ('ANALYSE_EN_COURS', 'BILAN_EN_REDACTION')) as en_analyse
FROM demandes_bilan
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY mois DESC;

CREATE VIEW vue_repartition_type_calcul AS
SELECT
    type_calcul,
    COUNT(*) as nombre,
    ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 2) as pourcentage
FROM demandes_bilan
WHERE type_calcul IS NOT NULL
GROUP BY type_calcul
ORDER BY nombre DESC;

CREATE VIEW vue_repartition_demographique AS
SELECT
    p.sexe,
    CASE
        WHEN EXTRACT(YEAR FROM AGE(p.date_naissance)) < 30 THEN '0-29'
        WHEN EXTRACT(YEAR FROM AGE(p.date_naissance)) < 50 THEN '30-49'
        WHEN EXTRACT(YEAR FROM AGE(p.date_naissance)) < 70 THEN '50-69'
        ELSE '70+'
    END as tranche_age,
    COUNT(*) as nombre
FROM patients p
JOIN demandes_bilan db ON p.id = db.patient_id
GROUP BY p.sexe, tranche_age
ORDER BY tranche_age, p.sexe;

-- ==================================================
-- FIN DU SCHÉMA
-- ==================================================
