/* eslint-disable @typescript-eslint/no-unused-vars */
// presentation/pages/Car/Formulaire.tsx

import React, { useEffect, useState } from 'react';
import { FormProvider, useFormContext } from '../Context/FormContext';
import { createNaissance, getOfficiersByCommune } from '../../../Service/naissanceServcie';
import FormulaireEnfant from './FormulaireEnfant';

import { useAuthInfo } from '../../../hooks/useAuthInfo';
import FormulairePere from '../../../components/ui/FormulairePere';
import FormulaireMere from '../../../components/ui/FormulaireMere';
import FormulaireDeclarant from '../../../components/ui/FormulaireDeclarant';
import FormulaireDeclaration from '../../../components/ui/FormulaireDeclaration';

interface FormulaireProps { onClose: () => void; }

const FormulaireContent = ({ onClose }: FormulaireProps) => {
    const { state, dispatch } = useFormContext();
    const userInfo = useAuthInfo(); 
    const { step, enfantData, pereData, mereData, declarantData, acteData, loading, error } = state;
    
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
                    if (data.length > 0 && !acteData.idOfficier) {
                        dispatch({ type: 'SET_ACTE_DATA', payload: { idOfficier: data[0].id } });
                    }
                } catch (err) {
                    console.error("Erreur chargement officiers par commune:", err);
                }
            }
        };
        fetchOfficiers();
    }, [dispatch, userInfo?.commune, acteData.idOfficier]);

    // 2. Utilitaire de formatage pour les Personnes (Père, Mère, Déclarant)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formatPersonneDto = (data: any, defaultYear: string) => ({
        id: data.id || null,
        nomPers: (data.nomPers || "").toUpperCase(),
        prenomPers: data.prenomPers || "",
        dateNaissPers: data.dateNaissPers || `${defaultYear}-01-01`,
        lieuNaissPers: data.lieuNaissPers || "Non précisé",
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
            const numActe = (acteData.numActeNaiss || "001").trim();
            const annee = acteData.registre?.toString() || "2026";
            const generatedNumNaiss = `${annee}-${numActe}`;

            const finalNaissanceDto = {
                numNaiss: generatedNumNaiss,
                numActeNaiss: numActe,
                registre: annee,
                legitime: true,
                typeNaiss: "DECLARATION",
                nomEnfant: (enfantData.nomEnfant || "").toUpperCase(),
                prenomEnfant: enfantData.prenomEnfant || "",
                sexeEnfant: enfantData.sexeEnfant === 'masculin' ? 'Masculin' : 'Féminin',
                dateNaissEnfant: enfantData.dateNaissEnfant,
                heureNaissEnfant: enfantData.heureNaissEnfant || "10:30",
                lieuNaissEnfant: enfantData.lieuNaissEnfant || "",
                commune: userInfo?.commune || "Fianar", // La commune de l'acte est celle de l'agent
                
                // ID de l'officier choisi dans la liste filtrée
                officierId: Number(acteData.idOfficier),
                
                pere: formatPersonneDto(pereData, "1990"),
                mere: formatPersonneDto(mereData, "1995"),
                declarant: (declarantData && declarantData.nomPers) ? {
                    id: null,
                    nom: declarantData.nomPers.toUpperCase(),
                    prenom: declarantData.prenomPers,
                    lien: (declarantData.lien || "PARENT").toUpperCase(),
                    present: true,
                    dateDecNaiss: enfantData.dateNaissEnfant, // Par défaut, date de déclaration = date naissance
                    heureDecNaiss: "12:00:00"
                } : null
            };

            await createNaissance(finalNaissanceDto);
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
                        value={acteData.idOfficier || ""}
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
                        value={acteData.registre || ""}
                        onChange={(e) => dispatch({ type: 'SET_ACTE_DATA', payload: { registre: Number(e.target.value) } })}
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Ex: 2026"
                        required
                    />
                </div>
            </div>

            {/* CONTENU DYNAMIQUE DES ÉTAPES */}
            <div className="flex-1 overflow-y-auto px-1">
                {step === 1 && <FormulaireEnfant />}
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
        <FormProvider>
            <FormulaireContent onClose={onClose} />
        </FormProvider>
    );
}