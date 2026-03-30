/* eslint-disable @typescript-eslint/no-explicit-any */
import { ActeNaissanceData } from "../../types/ActeNaissanceType";

const NAISSANCE_API_URL = 'http://localhost:8080/api/naissances'; 
const ACTE_URL = 'http://localhost:8080/api/naissances/acte'; 
const OFFICIER_URL = 'http://localhost:8080/api/officiers';

export interface ActeNaissanceListItem {
    id: number;
    numNaiss: string; 
    numActeNaiss: string; 
    nomEnfant: string;
    prenomEnfant: string;
    dateNaissEnfant: string; 
    lieuNaissEnfant : string;
    sexeEnfant: string;
    mere: { nomPers: string; prenomPers: string; }; 
    pere: { nomPers: string; prenomPers: string; };
}

/**
 * Utilitaire pour récupérer le Token actuel du localStorage
 */
const getAuthHeaders = () => {
    const token = localStorage.getItem('authToken'); 
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
    };
};

/**
 * RÉCUPÈRE LES OFFICIERS FILTRÉS PAR COMMUNE
 * @param commune Nom de la commune de l'utilisateur connecté
 */
export const getOfficiersByCommune = async (commune: string): Promise<any[]> => {
    if (!commune) return [];

    // On ajoute la commune en paramètre de requête (Query Param)
    const url = `${OFFICIER_URL}?commune=${encodeURIComponent(commune)}`;

    const response = await fetch(url, {
        method: 'GET',
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error(`Impossible de charger les officiers de la commune : ${commune}`);
    }
    return await response.json();
};

/**
 * Crée un nouvel acte de naissance
 */
export const createNaissance = async (dto: any): Promise<void> => {
    const authHeaders = getAuthHeaders();
    
    if (!authHeaders.Authorization) {
        throw new Error('Vous devez être connecté pour effectuer cette action.');
    }

    const response = await fetch(NAISSANCE_API_URL, { 
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify(dto)
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message || `Erreur serveur : ${response.status}`);
    }
};

/**
 * Récupère tous les actes (généralement filtrés par la commune de l'agent côté Backend)
 */
export const fetchNaissances = async (): Promise<ActeNaissanceListItem[]> => {
    const response = await fetch(NAISSANCE_API_URL, { 
        method: 'GET',
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        if (response.status === 401) throw new Error("Non autorisé.");
        throw new Error(`Erreur : ${response.statusText}`);
    }
    return await response.json();
};

/**
 * Récupère les données formatées pour l'impression (Kopia)
 */
export const getActe = async (numNaiss: string): Promise<ActeNaissanceData> => {
    if (!numNaiss) throw new Error("Le numéro d'acte est requis.");
    
    const ACTE_IMPRESSION_URL = `${ACTE_URL}/${encodeURIComponent(numNaiss)}`;

    const response = await fetch(ACTE_IMPRESSION_URL, { 
        method: 'GET',
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        if (response.status === 403) throw new Error("Accès refusé (403).");
        if (response.status === 404) throw new Error("Acte introuvable.");
        throw new Error(`Erreur [Impression]: ${response.status}`);
    }

    return await response.json();
};