// src/constants/pageTitles.ts

interface PageTitleMap {
  [key: string]: string;
}

export const PAGE_TITLES: PageTitleMap = {
  '/': 'Accueil',
  '/dashboard': 'Tableau de bord',
  '/voiture': 'Tous les voitures à loyer',
};

export const DEFAULT_PAGE_TITLE = 'Mon Application';