// src/RoutesApp.tsx

import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from "../../components/MainLayout";
import LoginPage from "../../pages/LoginPage";
import PrivateRoute from "../../components/PrivateRouts";
import { CarPage } from "../pages/Naissance/NaissancePage";
import { HomePage } from "../pages/Dashboard/HomePage";
import ActeNaissance from "../pages/Naissance/ActeNaissance";
import { DecesPages } from "../pages/Deces/DecesPages";

const RoutesApp: React.FC = () => {
    return (
        <Router>
            <Routes>
                {/* Route publique - ne nécessite pas d'authentification */}
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<div>Page d'inscription (à implémenter)</div>} />

                {/* Groupe de routes privées */}
                <Route element={<PrivateRoute><MainLayout /></PrivateRoute>}>
                    <Route path="/dashboard" element={<HomePage />} />
                    <Route path="/naissance" element={<CarPage />} />
                    <Route path="/naissance/acte/:numNaiss" element={<ActeNaissance />} />
                    <Route path="/deces" element={<DecesPages/>}/>
                </Route>

                {/* Gérer les routes 404 non trouvées */}
                <Route path="*" element={<div>404 - Page non trouvée</div>} />
            </Routes>
        </Router>
    )
}

export default RoutesApp;