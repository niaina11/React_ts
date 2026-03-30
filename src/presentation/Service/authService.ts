import axios from 'axios';
import { User } from '../domain/User';

// Utilise localhost si tu es sur le même PC, ou l'IP fixe si tu testes sur mobile
const API_URL = 'http://localhost:8080/api/auth';

export const authService = {
  async login(username: string, password: string, commune: string) {
    // eslint-disable-next-line no-useless-catch
    try {
      const user = new User(username, password, commune);
      user.validate();

      const response = await axios.post(`${API_URL}/login`, user);
      
      // ✅ TRÈS IMPORTANT : On retourne seulement la propriété 'token'
      // C'est ce qui évite le bug du [object Object]
      return response.data.token; 
      
    } catch (error) {
      throw error; 
    }
  },

  async register(username: string, password: string, commune: string) {
    // eslint-disable-next-line no-useless-catch
    try {
      const user = new User(username, password, commune);
      user.validate();
      const response = await axios.post(`${API_URL}/register`, user);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};