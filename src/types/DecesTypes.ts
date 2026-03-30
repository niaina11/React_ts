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
    nomPers: string;
    prenomPers: string;
    dateNaissPers: string;
    lieuNaissPers: string;
    adressePers: string;
    profPers: string;
    agePers: number | '';
    id?: number;
}

export interface DecesData {
    nomDecede: string;
    prenomDecede: string;
    sexeDecede: 'masculin' | 'feminin';
    lieuDeces: string;
    dateDeces: string;  
    heureDeces: string;
    causeDeces: string;
    adrDecede: string;
    dateNaissDecede: string;
    lieuNaissDecede: string;
}

export interface ActeDecesData {
    numDeces : string ;
    numActeDeces: string;
    // typeDeces : 'declaration' | 'jugement';
    registre: number;
    // commune : string;
    idOfficier : number;
}

export interface FormDeces {
    step : number;
    decesData : DecesData;
    mereData : PersonneData;  
    pereData : PersonneData;
    declarantData : DeclarantData;
    acteDecesData : ActeDecesData;
    loading: boolean;
    error: string | null;  
} 

export type FormDecesAction =
    | {type : "NEXT_STEP"}
    | {type : "PREVIOUS_STEP"}
    | {type : "SET_DECES_DATA"; payload : Partial<DecesData>}
    | {type : "SET_MERE_DATA"; payload : Partial<PersonneData>}
    | {type : "SET_PERE_DATA"; payload : Partial<PersonneData>}
    | {type : "SET_DECLARANT_DATA"; payload : Partial<DeclarantData>}
    | {type : "SET_ACTE_DATA"; payload : Partial<ActeDecesData>}
    | {type : "SET_LOADING"; loading : boolean}
    | {type : "SET_ERROR"; error : string | null}
    | {type : "RESET_FORM" };