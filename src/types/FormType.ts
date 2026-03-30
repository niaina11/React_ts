// src/types/FormTypes.ts

// --- 1. PERSONNE (Base pour Père, Mère, Déclarant) ---
export interface PersonneData {
    nomPers: string;
    prenomPers: string;
    dateNaissPers: string;
    lieuNaissPers: string;
    adressePers: string;
    profPers: string;
    agePers: number | ''; // Âge peut être vide ou un nombre
    vivant?: boolean; // Spécifique au Père/Mère
    id?: number; // Pour l'ID retourné par l'API
}

// --- 2. DÉCLARANT ---
export interface DeclarantData {
    dateDecNaiss: string;
    heureDecNaiss: string;
    lien: string;
    present: boolean;
    // La personne (nom, prénom, etc.) sera intégrée dans la structure globale
    // Pour simplifier le dispatch, nous allons stocker les champs directement pour l'instant
    // ou utiliser une structure aplatie :
    nomPers: string;
    prenomPers: string;
    dateNaissPers: string;
    lieuNaissPers: string;
    adressePers: string;
    profPers: string;
    agePers: number | '';
    id?: number;
}

// --- 3. ENFANT / ACTE (Naissance) ---
export interface EnfantData {
    nomEnfant: string;
    prenomEnfant: string;
    sexeEnfant: 'masculin' | 'feminin' | '';
    dateNaissEnfant: string;
    heureNaissEnfant: string;
    lieuNaissEnfant: string;
    jumeau: boolean; // Utilisons un booléen pour "Jumeau" vs "Unique"
    temoin: string; // À ajuster selon votre besoin
}

export interface ActeData {
    numNaiss: string;
    numActeNaiss: string;
    legitime: boolean; // Utilisons un booléen pour 0/1 ou 'oui'/'non'
    typeNaiss: 'declaration' | 'jugement';
    registre: number;
    idOfficier: number;
}

// --- 4. ÉTAT GLOBAL ET ACTIONS ---

export interface FormState {
    step: number;
    enfantData: EnfantData;
    pereData: PersonneData;
    mereData: PersonneData;
    declarantData: DeclarantData;
    acteData: ActeData;
    loading: boolean;
    error: string | null;
}

export type FormAction =
    | { type: 'NEXT_STEP' }
    | { type: 'PREVIOUS_STEP' }
    | { type: 'SET_ENFANT_DATA'; payload: Partial<EnfantData> }
    | { type: 'SET_PERE_DATA'; payload: Partial<PersonneData> }
    | { type: 'SET_MERE_DATA'; payload: Partial<PersonneData> }
    | { type: 'SET_DECLARANT_DATA'; payload: Partial<DeclarantData> }
    | { type: 'SET_ACTE_DATA'; payload: Partial<ActeData> }
    | { type: 'SET_LOADING'; loading: boolean }
    | { type: 'SET_ERROR'; error: string | null }
    | { type: 'RESET_FORM' };