import React from "react";
import { useAuthInfo } from "../../hooks/useAuthInfo";

interface HeaderPageProps {
  title: string;
}

// eslint-disable-next-line no-empty-pattern
export const HeaderPage: React.FC<HeaderPageProps> = ({ }) => {
  const userInfo = useAuthInfo();
  const displayName = userInfo?.username || 'Utilisateur';

  return (
    /* py-3 px-6 : On garde tes espacements originaux pour ne pas changer la taille */
    <div className="flex bg-[#1e293b] py-3 px-6 shadow-md border-b border-slate-700 items-center">
      
      {/* GAUCHE : Titre de la commune */}
      <div className="flex-1 flex items-center gap-3">
        <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
        <h1 className="text-lg font-bold text-left text-white tracking-tight uppercase">
          {userInfo?.commune ? `Commune : ${userInfo.commune}` : 'Déconnecté'}
        </h1>
      </div>

      {/* DROITE : Infos Utilisateur */}
      <div className="flex flex-1 items-center justify-end gap-4">
        <div className="text-right border-r border-slate-600 pr-4 hidden sm:block">
          <p className="text-white font-bold text-sm leading-none uppercase">{displayName}</p>
          <p className="text-slate-400 font-medium text-[10px] uppercase tracking-widest mt-1">Officier d'État Civil</p>
        </div>

        <div className="relative group">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=64&h=64&fit=crop&crop=face"
            alt="User Avatar"
            /* size-9 pour correspondre à ton design original */
            className="size-9 rounded-lg object-cover ring-2 ring-slate-700 shadow-sm transition-all"
          />
          <span className="absolute -bottom-1 -right-1 size-3 bg-emerald-500 border-2 border-[#1e293b] rounded-full"></span>
        </div>
      </div>
    </div>
  );
};