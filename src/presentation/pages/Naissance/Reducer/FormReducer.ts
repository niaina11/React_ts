// src/reducers/formReducer.ts

import { ActeData, DeclarantData, EnfantData, FormAction, FormState, PersonneData } from "../../../../types/FormType";

// --- ÉTATS INITIAUX DÉTAILLÉS (basés sur votre structure) ---

const initialPersonneData: PersonneData = {
    nomPers: '',
    prenomPers: '',
    dateNaissPers: '',
    lieuNaissPers: '',
    adressePers: '',
    profPers: '',
    agePers: '',
    vivant: true,
};

const initialDeclarantData: DeclarantData = {
    dateDecNaiss: '',
    heureDecNaiss: '',
    lien: '',
    present: true,
    nomPers: '',
    prenomPers: '',
    dateNaissPers: '',
    lieuNaissPers: '',
    adressePers: '',
    profPers: '',
    agePers: '',
};

const initialEnfantData: EnfantData = {
    nomEnfant: '',
    prenomEnfant: '',
    sexeEnfant: 'masculin',
    dateNaissEnfant: '', // 🛑 La date de référence pour le registre
    heureNaissEnfant: '',
    lieuNaissEnfant: '',
    jumeau: false,
    temoin: '',
};

const initialActeData: ActeData = {
    numNaiss: '',
    numActeNaiss: '',
    legitime: true,
    typeNaiss: 'declaration',
    registre: new Date().getFullYear(), // Initialisation par défaut à l'année courante
    idOfficier: 1,
};


// --- ÉTAT GLOBAL INITIAL ---

export const initialFormState: FormState = {
    step: 1,
    enfantData: initialEnfantData,
    pereData: initialPersonneData,
    mereData: initialPersonneData,
    declarantData: initialDeclarantData,
    acteData: initialActeData,
    loading: false,
    error: null,
};


// --- LA FONCTION REDUCER ---

export const formReducer = (state: FormState, action: FormAction): FormState => {
    switch (action.type) {
        
        // --- NAVIGATION ---
        case 'NEXT_STEP':
            return { ...state, step: Math.min(state.step + 1, 5) };
        case 'PREVIOUS_STEP':
            return { ...state, step: Math.max(state.step - 1, 1) };

        // --- MISE À JOUR DES DONNÉES ---
        case 'SET_ENFANT_DATA': {
            const updatedEnfantData = { ...state.enfantData, ...action.payload };
            
            // 🛑 LOGIQUE POUR LE REGISTRE
            let newActeData = state.acteData;
            
            // Vérifie si dateNaissEnfant est dans le payload ET qu'elle a une valeur
            if ('dateNaissEnfant' in action.payload && action.payload.dateNaissEnfant) {
                
                const dateString = action.payload.dateNaissEnfant as string; // Assume 'YYYY-MM-DD'
                
                // Extrait l'année (les 4 premiers caractères)
                const anneeRegistre = dateString.substring(0, 4); 

                // Met à jour l'objet acteData
                newActeData = {
                    ...state.acteData,
                    registre: parseInt(anneeRegistre) // Stocker comme nombre si c'est le type attendu
                };
            }
            
            // Retourne le nouvel état avec enfantData ET acteData mis à jour
            return { 
                ...state, 
                enfantData: updatedEnfantData, 
                acteData: newActeData 
            };
        }
        
        case 'SET_PERE_DATA':
            return { ...state, pereData: { ...state.pereData, ...action.payload } };
        case 'SET_MERE_DATA':
            return { ...state, mereData: { ...state.mereData, ...action.payload } };
        case 'SET_DECLARANT_DATA':
            return { ...state, declarantData: { ...state.declarantData, ...action.payload } };
        case 'SET_ACTE_DATA':
            // S'il y a un changement direct de l'acte, on l'applique simplement
            return { ...state, acteData: { ...state.acteData, ...action.payload } };

        // --- ÉTATS D'INTERFACE ---
        case 'SET_LOADING':
            return { ...state, loading: action.loading };
        case 'SET_ERROR':
            return { ...state, error: action.error };
            
        // --- RÉINITIALISATION ---
        case 'RESET_FORM':
            return initialFormState;

        default:
            return state;
    }
};