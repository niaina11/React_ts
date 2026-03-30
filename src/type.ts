// Requête de connexion envoyée à l'API
export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

// Requête d'inscription envoyée à l'API
export interface RegisterRequest {
  username: string;
  email: string;  
  password: string;
}

// Réponse reçue de l'API après une connexion réussie
export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  username: string; // Assurez-vous que votre backend renvoie ceci
  email: string;    // Assurez-vous que votre backend renvoie ceci
  roles: string[];  // Assurez-vous que votre backend renvoie ceci
}

// Structure de l'objet utilisateur que nous allons gérer côté frontend
export interface AuthUser {
  username: string;
  email: string;
  roles: string[];
}

// Interface pour les données de profil utilisateur (si vous avez un endpoint /profile)
export interface UserProfile {
  id: number;
  username: string;
  email: string;
  roles: string[];
  // Ajoutez d'autres champs si votre API /profile les renvoie
}