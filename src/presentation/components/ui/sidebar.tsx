'use client'
import { BabyIcon, ChevronLeft, Handshake, LayoutDashboard, LogOut, Settings, Users } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import { cn } from '../../../shared/utils'
import SidebarItem from './sidebar-items'

interface CollapsibleSidebarProps {
  className?: string
}

// eslint-disable-next-line no-empty-pattern
const CollapsibleSidebar: React.FC<CollapsibleSidebarProps> = ({ }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { logout, isLoading } = useAuth() // Récupération du logout depuis ton hook corrigé
  const navigate = useNavigate()

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev)
  }

  // --- CORRECTION DU BOUTON DECONNEXION ---
  const handleLogout = async () => {
    try {
      // 1. On appelle le logout du hook (qui vide localStorage et le state token)
      await logout() 
      
      // 2. On redirige vers la racine (Login) en remplaçant l'historique
      // Cela empêche l'utilisateur de cliquer sur "Retour" pour revoir les données
      navigate('/', { replace: true })
      
      // 3. Optionnel : On peut forcer un rechargement complet de la page 
      // pour garantir que tous les services/headers API sont réinitialisés
      // window.location.reload() 
      
    } catch (error) {
      console.error("Erreur pendant la déconnexion", error)
    }
  }

  const menuItems = [
    { icon: LayoutDashboard, label: 'Tableau de Bord', slug: '/dashboard' },
    { icon: BabyIcon, label: 'Naissances', slug: '/naissance' },
    { icon: Handshake, label: 'Décès', slug: '/deces' },
    { icon: Users, label: 'Utilisateurs', slug: '/user' },
  ]

  const userActions = [
    { icon: Settings, label: 'Paramètres', slug: '/settings' },
  ]

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-slate-100 bg-white font-sans fixed top-0 left-0 z-50 transition-all duration-300 shadow-2xl',
        isCollapsed ? 'w-20' : 'w-64',
      )}
    >
      <div className="relative px-5 py-8 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#1e293b] rounded-2xl shadow-lg shrink-0 transition-transform active:scale-95">
            <BabyIcon className="text-white size-5" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-black text-slate-800 tracking-tighter uppercase leading-none">
                ETAT CIVIL
              </span>
              <span className="text-[10px] font-bold text-[#06132c] uppercase tracking-widest">
                Admin Panel
              </span>
            </div>
          )}
        </div>
        
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-10 bg-white border border-slate-100 rounded-full p-1.5 shadow-md hover:text-[#ff4e2d] transition-all z-10 cursor-pointer"
        >
          <ChevronLeft className={cn('h-4 w-4 text-slate-400 transition-transform duration-300', isCollapsed && 'rotate-180')} />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        <ul className="space-y-2">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <SidebarItem {...item} isCollapsed={isCollapsed} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 mt-auto space-y-2">
        {userActions.map((item, idx) => (
          <SidebarItem key={idx} {...item} isCollapsed={isCollapsed} />
        ))}
        
        {/* BOUTON DECONNEXION CORRIGÉ */}
        <button 
          onClick={handleLogout}
          disabled={isLoading}
          type="button" // Important pour éviter les soumissions de formulaire accidentelles
          className="group w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-gradient-to-r hover:from-[#ff4e2d] hover:to-[#ff8d00] rounded-2xl transition-all duration-300 shadow-none border-none cursor-pointer disabled:opacity-50"
        >
          <LogOut className={cn('size-5 transition-transform group-hover:scale-110', isLoading && 'animate-spin')} />
          {!isCollapsed && (
            <span className="font-bold text-xs uppercase tracking-widest">
              {isLoading ? 'Déconnexion...' : 'Déconnexion'}
            </span>
          )}
        </button>
        
        {!isCollapsed && (
          <div className="pt-4 px-4">
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] text-center">
              © 2026 VERSION 1.0
            </p>
          </div>
        )}
      </div>
    </aside>
  )
}

export default CollapsibleSidebar