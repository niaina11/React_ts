import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const LoginPage: React.FC = () => {
    // États pour les champs du formulaire
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [selectedCommune, setSelectedCommune] = useState('');
    
    // États pour la gestion des communes dynamiques
    const [availableCommunes, setAvailableCommunes] = useState<string[]>([]);
    const [isFetchingCommunes, setIsFetchingCommunes] = useState(true);

    const navigate = useNavigate();
    const { login, isLoading, error, token } = useAuth();

    // 1. Charger les communes existantes en base au montage du composant
    useEffect(() => {
        const fetchCommunes = async () => {
            try {
                // Appel à l'endpoint public créé dans le UserRepository/Controller
                const response = await fetch('http://localhost:8080/api/users/public/communes');
                if (!response.ok) throw new Error("Erreur lors de la récupération des communes");
                
                const data: string[] = await response.json();
                setAvailableCommunes(data);
                
                // Sélectionner la première commune par défaut si la liste n'est pas vide
                if (data.length > 0) {
                    setSelectedCommune(data[0]);
                }
            } catch (err) {
                console.error("Erreur Backend:", err);
            } finally {
                setIsFetchingCommunes(false);
            }
        };

        fetchCommunes();
    }, []);

    // 2. Redirection automatique si le token est présent (après login réussi)
    useEffect(() => {
        if (token) {
            const timer = setTimeout(() => {
                navigate("/dashboard");
            }, 1500); 
            return () => clearTimeout(timer);
        }
    }, [token, navigate]);

    // 3. Soumission du formulaire
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // On passe les 3 paramètres au hook useAuth
        await login(username, password, selectedCommune);
    };

    return (
        <div className="bg-transparent flex items-center justify-center antialiased font-[Inter] px-5 py-5">
            <div className="relative flex w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden min-h-[600px] bg-gray-300">
                
                {/* PARTIE GAUCHE - Visuel d'accueil */}
                <div
                    className="flex-1 p-10 flex flex-col justify-center items-start text-white bg-cover bg-center bg-no-repeat relative"
                    style={{ backgroundImage: "url('https://fianarantsoa-tourisme.com/wp-content/uploads/2022/03/ville.jpg')" }}
                >
                    <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
                    <div className="relative z-10">
                        <h1 className="text-4xl font-bold mb-4 leading-tight">
                            Portail de l'État Civil
                        </h1>
                        <p className="text-lg opacity-90">
                            Système de gestion centralisé pour l'enregistrement et le suivi des actes de naissance.
                        </p>
                    </div>
                </div>

                {/* PARTIE DROITE - Formulaire de connexion */}
                <div className="flex-1 p-10 flex flex-col justify-center bg-gray-400">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 uppercase tracking-widest">
                        Connexion
                    </h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        {/* LISTE DÉROULANTE DYNAMIQUE DES COMMUNES */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="commune">
                                Commune de service
                            </label>
                            <div className="relative">
                                <select
                                    id="commune"
                                    name="commune"
                                    value={selectedCommune}
                                    onChange={(e) => setSelectedCommune(e.target.value)}
                                    disabled={isFetchingCommunes}
                                    className="w-full px-4 py-3 rounded-lg border bg-blue-600 border-gray-300 text-white font-semibold focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none appearance-none disabled:opacity-50"
                                    required
                                >
                                    {isFetchingCommunes ? (
                                        <option>Chargement des données...</option>
                                    ) : (
                                        availableCommunes.map((name, index) => (
                                            <option key={index} value={name} className="text-black bg-white">
                                                {name}
                                            </option>
                                        ))
                                    )}
                                    {!isFetchingCommunes && availableCommunes.length === 0 && (
                                        <option disabled>Aucune commune enregistrée</option>
                                    )}
                                </select>
                                {/* Petit indicateur visuel pour le select si on veut */}
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                </div>
                            </div>
                        </div>

                        {/* NOM D'UTILISATEUR */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="username">
                                Nom d'utilisateur
                            </label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border bg-blue-600 border-gray-300 text-white placeholder-blue-200 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                placeholder="Entrez votre identifiant"
                                required
                            />
                        </div>

                        {/* MOT DE PASSE */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
                                Mot de passe
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border bg-blue-600 border-gray-300 text-white placeholder-blue-200 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        {/* AFFICHAGE DES ERREURS DE CONNEXION */}
                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded shadow-sm animate-pulse">
                                <p className="text-xs font-bold text-red-700">{error}</p>
                            </div>
                        )}

                        {/* BOUTON DE CONNEXION */}
                        <button
                            type="submit"
                            disabled={isLoading || isFetchingCommunes}
                            className={`w-full py-4 rounded-xl font-black text-white tracking-widest transition-all duration-300 shadow-lg
                                ${isLoading 
                                    ? 'bg-gray-500 cursor-not-allowed' 
                                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:scale-[1.01] active:scale-95'
                                }
                            `}
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center space-x-3">
                                    <Loader2 className="h-5 w-5 animate-spin" /> 
                                    <span>VÉRIFICATION...</span>
                                </div>
                            ) : (
                                'MIDIRA'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;