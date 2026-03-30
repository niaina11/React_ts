/* eslint-disable @typescript-eslint/no-explicit-any */
const DECES_API = 'http://localhost:8080/api/deces';
const OFFICIER_URL = 'http://localhost:8080/api/officiers';

export interface ActeDecesList {
    id: number;
    numDeces : string;
    numActeDeces : string;
    nomDecede : string;
    prenomDecede : string;
    dateDeces : string;
    lieuDeces : string;
    sexeDecede : string;
    causeDeces : string;
    mere: { nomPers: string; prenomPers: string; }; 
    pere: { nomPers: string; prenomPers: string; };

}

const getAuthHeaders = () => {
    const token = localStorage.getItem('authToken'); 
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
    };
};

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

export const createDeces = async (dto: any): Promise<void> => {
    const authHeaders = getAuthHeaders();
    
    if (!authHeaders.Authorization) {
        throw new Error('Vous devez être connecté pour effectuer cette action.');
    }

    const response = await fetch(DECES_API, { 
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify(dto)
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message || `Erreur serveur : ${response.status}`);
    }
};

export const fetchDeces = async (): Promise<ActeDecesList[]> => {
    const response = await fetch(DECES_API, { 
        method: 'GET',
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        if (response.status === 401) throw new Error("Non autorisé.");
        throw new Error(`Erreur : ${response.statusText}`);
    }
    return await response.json();
};