/* eslint-disable @typescript-eslint/no-unused-vars */
// presentation/pages/Car/Formulaire.tsx

import React, { useEffect, useState } from 'react';
import { FormDecesProvider, useDecesContext } from '../Context/DecesContexte';
import { useAuthInfo } from '../../../hooks/useAuthInfo';
import FormulairePere from '../../../components/ui/FormulairePere';
import FormulaireMere from '../../../components/ui/FormulaireMere';
import FormulaireDeclarant from '../../../components/ui/FormulaireDeclarant';
import FormulaireDeclaration from '../../../components/ui/FormulaireDeclaration';
import { createDeces, getOfficiersByCommune } from '../../../Service/decesService';
import FormulaireDeces from './FormulaireDeces';

interface FormulaireProps { onClose: () => void; }

const FormulaireContent = ({ onClose }: FormulaireProps) => {
    const { state, dispatch } = useDecesContext();
    const userInfo = useAuthInfo(); 
    const { step, decesData, pereData, mereData, declarantData, acteDecesData, loading, error } = state;
    
    // État local pour stocker les officiers de la commune
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [officiers, setOfficiers] = useState<any[]>([]);

    // 1. Chargement des officiers filtrés par la commune de l'agent connecté
    useEffect(() => {
        const fetchOfficiers = async () => {
            if (userInfo?.commune) {
                try {
                    const data = await getOfficiersByCommune(userInfo.commune);
                    setOfficiers(data);
                    
                    // Sélection automatique du premier officier si aucun n'est encore choisi
                    if (data.length > 0 && !acteDecesData.idOfficier) {
                        dispatch({ type: 'SET_ACTE_DATA', payload: { idOfficier: data[0].id } });
                    }
                } catch (err) {
                    console.error("Erreur chargement officiers par commune:", err);
                }
            }
        };
        fetchOfficiers();
    }, [dispatch, userInfo?.commune, acteDecesData.idOfficier]);

    // 2. Utilitaire de formatage pour les Personnes (Père, Mère, Déclarant)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formatPersonneDto = (data: any, defaultYear: string) => ({
        id: data.id || null,
        nomPers: (data.nomPers || "").toUpperCase(),
        prenomPers: data.prenomPers || "",
        dateDecesPers: data.dateDecesPers || `${defaultYear}-01-01`,
        lieuDecesPers: data.lieuDecesPers || "Non précisé",
        profPers: data.profPers || "Sans",
        adressePers: data.adressePers || "Inconnue",
        nationalite: "Malagasy",
        agePers: data.agePers ? Number(data.agePers) : null,
        vivant: true
    });

    // 3. Soumission finale du formulaire
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: 'SET_LOADING', loading: true });

        try {
            const numActe = (acteDecesData.numActeDeces || "001").trim();
            const annee = acteDecesData.registre?.toString() || "2026";
            const generatedNumDeces = `${annee}-${numActe}`;

            const finalDecesanceDto = {
                numDeces: generatedNumDeces,
                numActeDeces: numActe,
                registre: annee,
                legitime: true,
                nomDecede: (decesData.nomDecede || "").toUpperCase(),
                prenomDecede: decesData.prenomDecede || "",
                sexeDecede: decesData.sexeDecede === 'masculin' ? 'Masculin' : 'Féminin',
                dateNaissDecede: decesData.dateNaissDecede,
                heureDeces: decesData.heureDeces || "10:30",
                lieuNaissDecede: decesData.lieuNaissDecede || "",
                lieuDeces: decesData.lieuDeces || "",
                causeDeces: decesData.causeDeces || "",
                adrDecede: decesData.adrDecede || "",
                commune: userInfo?.commune || "Fianar", // La commune de l'acte est celle de l'agent
                
                // ID de l'officier choisi dans la liste filtrée
                officierId: Number(acteDecesData.idOfficier),
                
                pere: formatPersonneDto(pereData, "1990"),
                mere: formatPersonneDto(mereData, "1995"),
                declarant: (declarantData && declarantData.nomPers) ? {
                    id: null,
                    nom: declarantData.nomPers.toUpperCase(),
                    prenom: declarantData.prenomPers,
                    lien: (declarantData.lien || "PARENT").toUpperCase(),
                    present: true,
                    dateDecDeces: decesData.dateDeces, // Par défaut, date de déclaration = date Decesance
                    heureDecDeces: "12:00:00"
                } : null
            };

            await createDeces(finalDecesanceDto);
            dispatch({ type: 'RESET_FORM' });
            onClose();
            alert("Acte enregistré avec succès !");
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            dispatch({ type: 'SET_ERROR', error: err.message || "Erreur lors de l'enregistrement." });
        } finally {
            dispatch({ type: 'SET_LOADING', loading: false });
        }
    };

    return (
        <form 
            onSubmit={step === 5 ? handleSubmit : (e) => { e.preventDefault(); dispatch({ type: 'NEXT_STEP' }); }} 
            className="flex flex-col h-full bg-white"
        >
            
            {/* SECTION REGISTRE ET OFFICIER (Fixe en haut) */}
            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                    <label className="text-[10px] font-black text-slate-500 mb-1 block uppercase tracking-wider">
                        Officier Responsable ({userInfo?.commune})
                    </label>
                    <select 
                        value={acteDecesData.idOfficier || ""}
                        onChange={(e) => dispatch({ type: 'SET_ACTE_DATA', payload: { idOfficier: parseInt(e.target.value) } })}
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        required
                    >
                        <option value="">Choisir un officier</option>
                        {officiers.map(off => (
                            <option key={off.id} value={off.id}>
                                {off.nomOff} {off.prenomOff} ({off.fonction})
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="text-[10px] font-black text-slate-500 mb-1 block uppercase tracking-wider">Année du Registre</label>
                    <input 
                        type="number"
                        value={acteDecesData.registre || ""}
                        onChange={(e) => dispatch({ type: 'SET_ACTE_DATA', payload: { registre: Number(e.target.value) } })}
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Ex: 2026"
                        required
                    />
                </div>
            </div>

            {/* CONTENU DYNAMIQUE DES ÉTAPES */}
            <div className="flex-1 overflow-y-auto px-1">
                {step === 1 && <FormulaireDeces />}
                {step === 2 && <FormulairePere />}
                {step === 3 && <FormulaireMere />}
                {step === 4 && <FormulaireDeclarant />}
                {step === 5 && <FormulaireDeclaration />}
                
                {error && (
                    <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-xs font-bold border border-red-200">
                        {error}
                    </div>
                )}
            </div>

            {/* BARRE DE NAVIGATION */}
            <div className="mt-6 pt-4 border-t flex justify-between items-center bg-white">
                {step > 1 && (
                    <button 
                        type="button" 
                        onClick={() => dispatch({ type: 'PREVIOUS_STEP' })} 
                        className="text-slate-400 font-bold text-xs uppercase hover:text-slate-600 transition-colors"
                    >
                        Retour
                    </button>
                )}
                <button 
                    type="submit" 
                    disabled={loading}
                    className="ml-auto bg-blue-600 text-white px-10 py-2.5 rounded font-bold text-xs uppercase shadow-md hover:bg-blue-700 disabled:bg-slate-300 transition-all"
                >
                    {loading ? "Chargement..." : (step === 5 ? "Valider l'acte" : "Suivant")}
                </button>
            </div>
        </form>
    );
};

// Export principal avec le Provider
export default function Formulaire({ onClose }: FormulaireProps) {
    return (
        <FormDecesProvider>
            <FormulaireContent onClose={onClose} />
        </FormDecesProvider>
    );
}