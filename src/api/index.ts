import axios from 'axios';

// Crée une instance d'Axios avec l'URL de base de votre backend Spring Boot
const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api', // <-- Assurez-vous que c'est l'URL correcte de votre API
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur de requêtes: ajoute le token JWT à l'en-tête Authorization
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;