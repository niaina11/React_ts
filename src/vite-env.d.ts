/// <reference types="vite/client" />

// src/types/env.d.ts

interface ImportMetaEnv {
    readonly VITE_REACT_APP_APACHE_URL: string; // Pour les projets basés sur Vite
    readonly REACT_APP_APACHE_URL: string;      // Pour les projets basés sur Create React App (CRA)
}

interface ProcessEnv {
    readonly NODE_ENV: 'development' | 'production' | 'test';
    readonly REACT_APP_APACHE_URL: string | undefined;
}

// Déclaration pour les projets basés sur CRA/Webpack
declare namespace NodeJS {
    type ProcessEnv = ProcessEnv
}
