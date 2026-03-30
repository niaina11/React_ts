// src/components/MainLayout.tsx

import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom'; // Importez useLocation



// Importez les pages qui utiliseront ce layout (vos pages de contenu)
// Ces pages NE DOIVENT PAS contenir la sidebar ni le header, juste leur contenu.
import { HomePage as DashboardContentPage } from '../presentation/pages/Dashboard/HomePage'; // Renommé pour éviter la confusion
import { DEFAULT_PAGE_TITLE, PAGE_TITLES } from '../constants/PageTitle';
import CollapsibleSidebar from '../presentation/components/ui/sidebar';
import { HeaderPage } from '../presentation/components/ui/headerPage';
import {CarPage} from '../presentation/pages/Naissance/NaissancePage';
import ActeNaissance from '../presentation/pages/Naissance/ActeNaissance';
import { DecesPages } from '../presentation/pages/Deces/DecesPages';
// import ProfilePage from '../pages/ProfilePage'; // Si vous avez d'autres pages
// import LocationsPage from '../pages/LocationsPage';

const MainLayout: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  // Déterminez le titre de la page en fonction du chemin
  const pageTitle = PAGE_TITLES[currentPath] || DEFAULT_PAGE_TITLE;

  return (
    <div className="flex h-screen">
      <CollapsibleSidebar />

      {/* Conteneur principal du contenu (header + main) */}
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <HeaderPage title={pageTitle} />

        {/* Zone de défilement pour le contenu des pages */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50"> {/* Ajoutez un fond gris clair pour le contenu */}
          <Routes>
            <Route path="/dashboard" element={<DashboardContentPage />} />
            <Route path="/naissance" element={<CarPage />} />
            <Route path="/naissance/acte/:numNaiss" element={<ActeNaissance />} />
            <Route path="/deces" element={<DecesPages />} />
            {/* Si vous voulez que la route '/' à l'intérieur de ce layout mène aussi à la page d'accueil/dashboard */}
            {/* <Route path="/" element={<DashboardContentPage />} /> */}
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;