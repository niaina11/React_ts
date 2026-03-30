/* eslint-disable @typescript-eslint/no-unused-vars */
import { ActeDecesData, DecesData, DeclarantData, FormDeces, FormDecesAction, PersonneData } from "../../../../types/DecesTypes";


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

const initialDefuntData: DecesData = {
    nomDecede: "",
    prenomDecede: "",
    sexeDecede: 'masculin',
    lieuDeces: "",
    dateDeces: "",  
    heureDeces: "",
    causeDeces: "",
    adrDecede: "",
    dateNaissDecede: "",
    lieuNaissDecede: "",
};

const intialActeDecesData: ActeDecesData = {
    numDeces: '',
    numActeDeces: '',
    registre: new Date().getFullYear(), // Initialisation par défaut à l'année courante
    idOfficier: 1,
};

export const initialFormDecesState: FormDeces = {
    step: 1,
    decesData: initialDefuntData,
    mereData: initialPersonneData,
    pereData: initialPersonneData,
    declarantData: initialDeclarantData,
    acteDecesData: intialActeDecesData,
    loading: false,
    error: null,
}

export const formDecesReducer = (state: FormDeces, action: FormDecesAction): FormDeces => {
    switch(action.type){
        case 'NEXT_STEP':
            return {...state, step: Math.min(state.step + 1, 5)};
        case 'PREVIOUS_STEP':
            return {...state, step: Math.max(state.step -1, 1)};
        case 'SET_DECES_DATA' :{
            const updatedDefuntData = {...state.decesData, ...action.payload};

            let newActeDeces = state.acteDecesData;

            if('dateDeces' in action.payload && action.payload.dateDeces){
                const dateString = action.payload.dateDeces as string;
                const anneRegistre = dateString.substring(0,4);

                newActeDeces = {
                    ...state.acteDecesData,
                    registre: parseInt(anneRegistre)
                };
            }

            return {
                ...state,
                decesData: updatedDefuntData,
                acteDecesData: newActeDeces
            };
        }

        case 'SET_PERE_DATA':
            return { ...state, pereData: { ...state.pereData, ...action.payload } };
        case 'SET_MERE_DATA':
            return { ...state, mereData: { ...state.mereData, ...action.payload } };
        case 'SET_DECLARANT_DATA':
            return { ...state, declarantData: { ...state.declarantData, ...action.payload } };
        case 'SET_ACTE_DATA' :
            return { ...state, acteDecesData: { ...state.acteDecesData, ...action.payload}};
        case 'SET_LOADING':
            return { ...state, loading: action.loading };
        case 'SET_ERROR':
            return { ...state, error: action.error };

        case 'RESET_FORM':
            return initialFormDecesState;
        default:
            return state;
            
    }
}