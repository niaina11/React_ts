// N'oubliez pas d'installer 'jwt-decode' (npm install jwt-decode)
import { useState, useEffect } from 'react';
import { jwtDecode, JwtPayload } from 'jwt-decode';

// Définition de l'interface pour nos claims personnalisés
// Assurez-vous que ce type est accessible où vous l'utilisez.
interface CustomJwtPayload extends JwtPayload {
    commune: string; 
}

interface UserAuthInfo {
    username: string;
    commune: string;
}

/**
 * Hook personnalisé pour récupérer les informations de l'utilisateur connecté 
 * à partir du token JWT stocké dans le localStorage.
 */
export const useAuthInfo = (): UserAuthInfo | null => {
    const [userInfo, setUserInfo] = useState<UserAuthInfo | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        
        if (token) {
            try {
                // Utilisation du generic pour forcer le typage
                const decoded = jwtDecode<CustomJwtPayload>(token);
                
                // Le nom d'utilisateur est dans 'sub' et la commune dans notre claim personnalisé
                const username = decoded.sub;
                const commune = decoded.commune; 

                if (username && commune) {
                    setUserInfo({ username, commune });
                }
            } catch (error) {
                // Gérer les tokens invalides ou expirés
                console.error("Erreur lors du décodage du JWT:", error);
                setUserInfo(null);
            }
        }
    }, []);

    return userInfo;
};