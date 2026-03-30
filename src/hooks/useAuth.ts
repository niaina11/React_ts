import { useState } from 'react';
import axios from 'axios';
import { authService } from '../presentation/Service/authService';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [error, setError] = useState<any>(null);
  
  // 1. On initialise le state avec le token présent dans le storage s'il existe
  const [token, setToken] = useState<string | null>(localStorage.getItem('authToken'));

  const login = async (username: string, password: string, commune: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const receivedToken = await authService.login(username, password, commune);
      
      // 2. Stockage persistant ET mise à jour du state
      localStorage.setItem('authToken', receivedToken);
      setToken(receivedToken);

      // Petit délai pour l'expérience utilisateur (facultatif)
      await new Promise(resolve => setTimeout(resolve, 700));
      
      return receivedToken; // Utile pour enchaîner une action après le login
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data || 'Erreur de connexion');
      } else {
        setError('Une erreur inattendue est survenue.');
      }
      throw err; // On propage l'erreur pour la gérer dans le composant si besoin
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setIsLoading(true);
    try {
      // 3. Destruction totale des données de session
      localStorage.removeItem('authToken');
      localStorage.removeItem('user'); // Au cas où tu stockes les infos user
      
      // 4. Reset des states React
      setToken(null);
      setError(null);
      
      console.log("Session détruite avec succès");
    } catch (err) {
      console.error("Erreur lors de la déconnexion :", err);
    } finally {
      setIsLoading(false);
    }
  };

  // On retourne aussi un booléen simple pour savoir si on est authentifié
  const isAuthenticated = !!token;

  return { login, logout, isLoading, error, token, isAuthenticated };
};