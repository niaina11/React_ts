import { faBaby, faEdit, faPrint, faSearch } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCallback, useEffect, useState } from "react";
import { ActeDecesList, fetchDeces } from "../../../Service/decesService";
import { NavLink } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Formulaire from "./Formulaire";
import CenteredModal from "../../Naissance/Ui/CenteredModal";

const ITEMS_PER_PAGE = 10;

export const DecesList: React.FC = () => {

    const [actes, setActes] = useState<ActeDecesList[]>([]);
        const [loading, setLoading] = useState(true);
        const [, setError] = useState<string | null>(null);
        const [isAddModalOpen, setIsAddModalOpen] = useState(false);
        const [currentPage, setCurrentPage] = useState(1);
    
        const loadActes = useCallback(async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchDeces();
                setActes(data);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (err) {
                setError("Erreur de chargement");
            } finally {
                setLoading(false);
            }
        }, []);
    
        useEffect(() => { loadActes(); }, [loadActes]);
    
        const handleCloseAddModal = () => { setIsAddModalOpen(false); loadActes(); };
    
        const totalItems = actes.length;
        const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
        const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
        const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
        const currentItems = actes.slice(indexOfFirstItem, indexOfLastItem);
    
        const paginate = (pageNumber: number) => {
            if (pageNumber >= 1 && pageNumber <= totalPages) setCurrentPage(pageNumber);
        };
    
        if (loading) return <div className="p-10 text-slate-400 font-medium">Chargement des données sécurisées...</div>;
    return(
        <div className="h-screen w-full flex flex-col bg-[#f1f5f9] overflow-hidden font-sans">
            
            {/* TOOLBAR BLANCHE */}
            <div className="flex-none h-20 bg-white px-8 flex justify-between items-center border-b border-slate-200 z-10">
                <div>
                    <h2 className="text-slate-900 text-xl font-extrabold tracking-tight uppercase">Registres</h2>
                    <p className="text-slate-500 text-[10px] font-semibold uppercase tracking-widest">Actes de Déces Numérisés</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Rechercher par numéro ou nom..."
                            className="w-80 bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                    <button
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest transition-all shadow-md active:scale-95 flex items-center border-none cursor-pointer"
                        onClick={() => setIsAddModalOpen(true)}
                    >
                        <FontAwesomeIcon icon={faBaby} className="mr-2" /> Nouvel Enregistrement
                    </button>
                </div>
            </div>

            {/* TABLEAU */}
            <div className="flex-1 p-6 overflow-hidden flex flex-col">
                <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
                    
                    <div className="flex-none bg-slate-50/50 border-b border-slate-100">
                        <table className="min-w-full">
                            <thead>
                                <tr className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                                    <th className="px-6 py-4 text-center w-24 border-r border-slate-100">N°</th>
                                    <th className="px-6 py-4 text-left">Nom & Prénoms du défunt</th>
                                    <th className="px-6 py-4 text-center w-48">Date de Naissance</th>
                                    <th className="px-6 py-4 text-center w-48">Lieu de déces</th>
                                    <th className="px-6 py-4 text-center w-48">Cause de déces</th>
                                    <th className="px-6 py-4 text-center w-24">Sexe</th>
                                    <th className="px-6 py-4 text-center w-32">Actions</th>
                                </tr>
                            </thead>
                        </table>
                    </div>

                    <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                        <table className="min-w-full">
                            <tbody className="divide-y divide-slate-100">
                                {currentItems.map((acte) => (
                                    <tr key={String(acte.numDeces)} className="hover:bg-blue-50/50 transition-colors group">
                                        <td className="px-6 py-4 text-center text-xs font-bold text-slate-400 w-24 border-r border-slate-50">#{acte.numActeDeces}</td>
                                        <td className="px-6 py-4">
                                            <div className="text-slate-900 font-bold text-sm tracking-tight group-hover:text-blue-600 transition-colors uppercase">
                                                {acte.nomDecede} {acte.prenomDecede}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center text-xs text-slate-500 w-48 font-semibold">
                                            {new Date(acte.dateDeces).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td className="px-6 py-4 text-center text-xs text-slate-500 w-48 font-semibold">
                                            {(acte.lieuDeces)}
                                        </td>

                                        <td className="px-6 py-4 text-center text-xs text-slate-500 w-48 font-semibold">
                                            {(acte.causeDeces)}
                                        </td>
                                        
                                        <td className="px-6 py-4 text-center w-24">
                                            <span className={`px-2 py-1 rounded text-[9px] font-bold tracking-tighter ${acte.sexeDecede === 'M' ? 'bg-blue-100 text-blue-700' : 'bg-rose-100 text-rose-700'}`}>
                                                {acte.sexeDecede}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center w-32 space-x-6">
                                            <button className="text-slate-300 hover:text-blue-500 transition-colors cursor-pointer border-none bg-transparent">
                                                <FontAwesomeIcon icon={faEdit} />
                                            </button>
                                            <NavLink to={`/naissance/acte/${acte.numDeces}`} className="text-slate-300 hover:text-indigo-600">
                                                <FontAwesomeIcon icon={faPrint} />
                                            </NavLink>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* PAGINATION */}
            <div className="flex-none h-14 bg-white border-t border-slate-200 px-8 flex justify-between items-center">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Résultats {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, totalItems)} sur {totalItems}
                </div>
                
                <div className="flex items-center space-x-2">
                    <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} className="p-2 text-slate-400 hover:text-blue-600 disabled:opacity-20 border-none bg-transparent cursor-pointer">
                        <ChevronLeft size={18} />
                    </button>
                    
                    <div className="flex space-x-1">
                        <span className="bg-blue-600 text-white w-8 h-8 flex items-center justify-center rounded text-xs font-bold shadow-sm">
                            {currentPage}
                        </span>
                        <span className="text-slate-300 w-8 h-8 flex items-center justify-center text-xs font-bold">
                            /
                        </span>
                        <span className="bg-slate-100 text-slate-600 w-8 h-8 flex items-center justify-center rounded text-xs font-bold">
                            {totalPages}
                        </span>
                    </div>

                    <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages} className="p-2 text-slate-400 hover:text-blue-600 disabled:opacity-20 border-none bg-transparent cursor-pointer">
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            <CenteredModal isOpen={isAddModalOpen} onClose={handleCloseAddModal} title="NOUVEL ENREGISTREMENT">
                <Formulaire onClose={handleCloseAddModal} />
            </CenteredModal>
        </div>
    )
}