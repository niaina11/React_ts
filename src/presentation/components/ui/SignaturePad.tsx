import React, { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

interface SignaturePadProps {
    onSave: (dataUrl: string) => void;
    width?: number;
    height?: number;
}

const SignaturePad: React.FC<SignaturePadProps> = ({ onSave, width = 400, height = 200 }) => {
    const sigPad = useRef<SignatureCanvas | null>(null);
    const [isEmpty, setIsEmpty] = useState(true);

    const clearSignature = () => {
        sigPad.current?.clear();
        setIsEmpty(true);
    };

    const saveSignature = () => {
        if (sigPad.current && !sigPad.current.isEmpty()) {
            // Récupère la signature au format Data URL (PNG)
            const dataURL = sigPad.current.toDataURL('image/png');
            onSave(dataURL);
        } else {
            alert("Veuillez d'abord signer l'acte.");
        }
    };
    
    // Gère le changement d'état du pad
    const handleBegin = () => {
        if (isEmpty) {
            setIsEmpty(false);
        }
    };

    return (
        <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg shadow-inner">
            <h3 className="text-lg font-semibold mb-2">Signature de l'Officier d'État Civil</h3>
            
            <SignatureCanvas
                penColor='black'
                canvasProps={{ 
                    width: width, 
                    height: height, 
                    className: 'sigCanvas border border-gray-400 bg-white rounded cursor-crosshair' 
                }}
                ref={sigPad}
                onBegin={handleBegin}
            />
            
            <div className="flex mt-3 space-x-3">
                <button
                    onClick={clearSignature}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded text-sm transition"
                >
                    Effacer
                </button>
                <button
                    onClick={saveSignature}
                    // Désactive le bouton si le pad est vide
                    disabled={isEmpty} 
                    className={`font-bold py-1 px-3 rounded text-sm transition ${
                        isEmpty ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                >
                    Enregistrer et Valider l'Acte
                </button>
            </div>
        </div>
    );
};

export default SignaturePad;