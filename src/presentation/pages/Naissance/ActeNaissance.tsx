import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getActe } from "../../Service/naissanceServcie";
import imgg from "../../../core/config/imageGetter";
import { COMMUNE_LOGOS } from "../../../core/config/communeLogo"; 
import { useAuth } from "../../../hooks/useAuth"; 
import HeaderActe from "../../components/ui/HeaderActe";
import SignaturePad from '../../components/ui/SignaturePad'; 
import { faEdit, faPrint } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./acte.css";

interface ActeDataItem { classe: string; valeur: string; }
interface ActeNaissanceData { 
    marge: ActeDataItem[]; 
    contents: ActeDataItem[]; 
    mentions: string[]; 
    footers: ActeDataItem[]; 
    commune?: string; 
}

const INITIAL_DATA: ActeNaissanceData = { marge: [], contents: [], mentions: [], footers: [] };
const OFFICIERS = [
    { id: 1, nom: "RAKOTONIRINA Emmanuel Justin", titre: "Maire" }, 
    { id: 2, nom: "RANDRIANINA Bodo", titre: "Officier" }
];

const ActeNaissance: React.FC = () => {
    const { numNaiss } = useParams<{ numNaiss: string }>();
    const [isPrinted, setIsPrinted] = useState<boolean>(false);
    const [data, setData] = useState<ActeNaissanceData>(INITIAL_DATA);
    const [fontSize, setFontSize] = useState<number>(15);
    const [loading, setLoading] = useState<boolean>(true);
    const [officierId, setOfficierId] = useState<number | null>(null);
    const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
    const [isSignedNum, setIsSignedNum] = useState<boolean>(false);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { user } = useAuth() as any;

    /**
     * LOGIQUE DE RÉCUPÉRATION DU LOGO (CORRIGÉE)
     */
    const getCommuneLogo = () => {
        const userCommune = user?.commune?.trim() || "";

        // On cherche d'abord la correspondance exacte (Majuscules incluses)
        if (COMMUNE_LOGOS[userCommune]) {
            return imgg(COMMUNE_LOGOS[userCommune]);
        }

        // Sinon on cherche en ignorant la casse (tout en minuscule)
        const entries = Object.entries(COMMUNE_LOGOS);
        const match = entries.find(([key]) => key.toLowerCase() === userCommune.toLowerCase());

        if (match) {
            return imgg(match[1]);
        }

        // Par défaut
        return imgg(COMMUNE_LOGOS["default"] || "armoiri.png");
    };

    const printPaper = () => { window.print(); setIsPrinted(false); };

    useEffect(() => {
        const fetchActeData = async () => {
            if (!numNaiss) return;
            setLoading(true);
            try {
                const response = await getActe(numNaiss);
                setData(response);
            } catch (error) { console.error(error); } finally { setLoading(false); }
        };
        fetchActeData();
    }, [numNaiss]);

    useEffect(() => {
        if (isPrinted) {
            const timer = setTimeout(() => { printPaper(); }, 100);
            return () => clearTimeout(timer);
        }
    }, [isPrinted]);

    const sendSignatureToApi = async (dataUrl: string, numActe: string, officierId: number) => {
        setLoading(true);
        try {
            console.log("Saving Signature:", numActe, officierId);
            await new Promise(r => setTimeout(r, 1000)); 
            setIsSignedNum(true);
        } catch (e) { console.error(e); } finally { setLoading(false); }
    };

    if (loading) return <div className="text-center mt-10 text-white font-sans uppercase tracking-widest">Chargement de l'acte...</div>;

    return (
        <div className={isPrinted ? "bg-white" : "min-h-screen bg-app-bg py-6 px-4 font-sans"} style={{ fontSize: `${fontSize}px` }}>
            
            {!isPrinted && !isSignedNum && (
                <div className="max-w-5xl mx-auto flex my-3 justify-between w-full p-4 bg-toolbar rounded-2xl shadow-xl print:hidden border border-white/5">
                    <div className="flex space-x-4 items-center">
                        <button onClick={() => setIsPrinted(true)} className="flex items-center bg-white/5 hover:bg-white/10 text-white font-bold py-2 px-4 rounded-xl transition border-none cursor-pointer">
                            <FontAwesomeIcon icon={faPrint} className="mr-2 text-slate-400" /> Imprimer
                        </button>
                        <NavLink to={`/naissance/form/${numNaiss}`} className="flex items-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-4 rounded-xl transition no-underline shadow-lg">
                            <FontAwesomeIcon icon={faEdit} className="mr-2" /> Modifier
                        </NavLink>
                        <div className="flex items-center ml-4 p-1.5 border border-slate-700 rounded-xl bg-slate-900/50">
                            <label className="text-[10px] font-bold text-slate-500 uppercase px-2">Officier :</label>
                            <select value={officierId || ''} onChange={(e) => setOfficierId(parseInt(e.target.value))} className="bg-transparent text-white text-sm outline-none border-none cursor-pointer">
                                <option value="" className="text-black">-- Choisir --</option>
                                {OFFICIERS.map(o => <option key={o.id} value={o.id} className="text-black">{o.nom}</option>)}
                            </select>
                        </div>
                    </div>
                    <select value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))} className="bg-white/5 text-white border-none p-2 rounded-lg outline-none font-bold cursor-pointer">
                        {[14, 15, 16, 17].map(v => <option key={v} value={v} className="text-black">{v}px</option>)}
                    </select>
                </div>
            )}

            <div className={`mx-auto font-acte transition-all ${isPrinted ? "shadow-none" : "my-8 bg-paper border border-white/10 w-[210mm] min-h-[297mm] shadow-[0_0_50px_rgba(0,0,0,0.5)]"}`}>
                <div className="p-16 text-slate-900">
                    <div className="acte-content-wrapper">
                        
                        <div className="marge">
                            <div className="flex justify-center mt-10">
                                <img 
                                    src={getCommuneLogo()} 
                                    alt="Logo" 
                                    className="w-24 h-24 object-contain"
                                    onError={(e) => (e.currentTarget.src = imgg("armoiri.png"))} 
                                />
                            </div>
                            <div className="text-center mt-6 text-slate-500 italic text-[0.9em]">
                                {data.marge.map((item, key) => <div key={key} className={item.classe}>{item.valeur}</div>)}
                            </div>
                        </div>

                        <div className="main-content">
                            <div className="text-center mb-10">
                                <img src={imgg("saina.png")} alt="Drapeau" className="w-16 mx-auto mb-4 opacity-50" />
                                <h2 className="font-bold text-xl tracking-[0.2em] uppercase m-0">Repoblikan'i Madagasikara</h2>
                                <p className="text-[10px] uppercase text-slate-400 m-0 mt-1 tracking-widest italic">Fitiavana - Tanindrazana - Fandrosoana</p>
                            </div>

                            <HeaderActe />

                            <div className="mt-8 space-y-4 text-justify leading-relaxed">
                                {data.contents.map((item, key) => <div key={key} className={item.classe}>{item.valeur}</div>)}
                            </div>

                            {data.mentions.length > 0 && (
                                <div className="mt-8 p-4 bg-black/5 rounded-lg border-l-2 border-slate-300 italic text-sm">
                                    {data.mentions.map((v, i) => <div key={i}>{v}</div>)}
                                </div>
                            )}

                            <div className="mt-10 space-y-1 text-right">
                                {data.footers.map((item, i) => <div key={i} className={`${item.classe} font-bold`}>{item.valeur}</div>)}
                            </div>
                            
                            <div className="flex justify-center mt-12 print:hidden">
                                {isSignedNum && signatureDataUrl ? (
                                    <img src={signatureDataUrl} alt="Signature numérique" className="w-48 h-24 object-contain mix-blend-multiply" />
                                ) : officierId && (
                                    signatureDataUrl ? (
                                        <div className="text-center p-4 bg-white/50 rounded-xl border border-dashed border-slate-300">
                                            <img src={signatureDataUrl} alt="Aperçu" className="w-40 h-20 object-contain mx-auto mix-blend-multiply mb-3" />
                                            <button onClick={() => sendSignatureToApi(signatureDataUrl, numNaiss!, officierId)} className="bg-slate-800 text-white px-8 py-2 rounded-xl font-bold cursor-pointer border-none shadow-lg hover:bg-slate-700">Valider la signature</button>
                                        </div>
                                    ) : (
                                        <SignaturePad onSave={(url) => setSignatureDataUrl(url)} />
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActeNaissance;