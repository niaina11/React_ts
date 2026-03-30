import { useState } from 'react';
import { authService } from '../Service/authService';


export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('authToken'));

  const login = async (username: string, password: string, commune: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await authService.login(username, password, commune);

      // ✨ LA CORRECTION : On vérifie si data est l'objet ou déjà la string
      const extractedToken = typeof data === 'string' ? data : data.token;

      if (!extractedToken) {
        throw new Error("Le serveur n'a pas renvoyé de jeton valide.");
      }

      // On stocke la string pure, pas l'objet
      localStorage.setItem('authToken', extractedToken);
      setToken(extractedToken);

      console.log("Token enregistré avec succès !");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erreur de connexion';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setToken(null);
  };

  return { login, logout, isLoading, error, token };
};