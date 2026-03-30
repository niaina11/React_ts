// src/api/auth.ts
import { AuthResponse, LoginRequest, RegisterRequest } from '../type';
import apiClient from './index';


// Fonction pour la connexion
export const login = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/auth/login', data);
  return response.data;
};

// Fonction pour l'inscription
export const register = async (data: RegisterRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/auth/register', data);
  return response.data;
};

// Ajoutez d'autres fonctions liées à l'authentification si nécessaire (ex: mot de passe oublié)