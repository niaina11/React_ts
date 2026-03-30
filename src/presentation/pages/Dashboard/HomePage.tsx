import React from "react";
import { DASHBOARD_CARD_DATA } from "./constant";
import { CardComponents } from "../../components/ui/CardComponent";
import ChartComponent from "../../components/ui/ChartComponent";
import BarChartComponent from "../../components/ui/BarChartComponent";

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-8 p-2">
      {/* En-tête du Dashboard */}
      <div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">
          Tableau de Bord
        </h1>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
          Statistiques de la commune • Fevrier 2026
        </p>
      </div>

      {/* Section des cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DASHBOARD_CARD_DATA.map((card) => (
          <CardComponents
            key={card.id}
            title={card.title}
            value={card.value}
            percentage={card.percentage}
            icon={card.icon}
            valueColor={card.valueColor}
            shadowColor={card.shadowColor}
          />
        ))}
      </div>

      {/* Section des graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-50">
          <div className="flex flex-col mb-6">
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-tighter">
              Évolution des Naissances
            </h2>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Analyse mensuelle</span>
          </div>
          <div className="h-[300px]">
             <ChartComponent />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-50">
          <div className="flex flex-col mb-6">
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-tighter">
              Comparaison Actes / Décès
            </h2>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Volume par trimestre</span>
          </div>
          <div className="h-[300px]">
            <BarChartComponent />
          </div>
        </div>
      </div>
    </div>
  );
};