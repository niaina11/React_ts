import React from 'react';

// Utilisation de React.FC pour typer le composant comme une fonction React
const HeaderActe: React.FC = () => {
    return (
        <div className="text-center" style={{ marginTop : 10, marginBottom : 10 }}>
            <div style={{
                fontSize: 14,
                marginTop: 25,
            }}>Lalàna N°61-025 tamin'ny 09 Oktobra 1961</div>
            <div style={{
                fontSize: 24,
                fontWeight: "bold"
            }}>KOPIA SORA-PIANKOHONANA</div>
        </div >
    );
}

export default HeaderActe;