import React from 'react';
import { faIdCard, faUser, faCalendarTimes, faCalendar, faLocation } from '@fortawesome/free-solid-svg-icons';
import InputField from '../../../components/InputField';
import { useDecesContext } from '../Context/DecesContexte';

export default function FormulaireDeces() {
  const { state, dispatch } = useDecesContext();
  const { decesData, acteDecesData } = state;

  // 1. GESTIONNAIRE POUR LES DONNÉES DE L'ENFANT (y compris JUMEAU)
  const handleDecesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    let value: string | boolean = e.target.value;

    // 🛑 LOGIQUE DE CONVERSION POUR LE CHAMP 'jumeau' (booléen)

    dispatch({ type: 'SET_DECES_DATA', payload: { [name]: value } });
  };

  // 2. GESTIONNAIRE POUR LES DONNÉES DE L'ACTE (y compris LÉGITIMITÉ)
  const handleActeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    let value: string | boolean = e.target.value;

    // 🛑 LOGIQUE DE CONVERSION POUR LE CHAMP 'legitime' (booléen)
    if (name === 'legitime') {
      // Si la valeur est 'Oui', on stocke true.
      value = e.target.value === 'Oui';
    }

    dispatch({ type: 'SET_ACTE_DATA', payload: { [name]: value } });
  };

  return (
    <>
      <h1 className='text-xl font-semibold text-gray-800'>A propos du décédé</h1>
      <hr className='text-gray-300 my-2' />

      {/* Champ de légitimité */}
      <div className="mt-4">
        {/* <div className="flex justify-start">
          <label className="font-bold text-gray-800">Légitimité</label>
        </div> */}
        <div className="form-group flex space-x-4 mt-2">
          <div className="form-check">
            {/* <input 
              name="legitime" 
              id="oui-legitime" 
              value="Oui" 
              className="form-check-input" 
              type="radio" 
              onChange={handleActeChange} 
              // VÉRIFIE le booléen: acteDecesData.legitime doit être true ou false
              checked={acteDecesData.legitime === true} 
            /> */}
            <label htmlFor="oui-legitime" className="form-check-label text-base text-gray-700 px-1">Oui</label>
          </div>
          {/* <div className="form-check">
            <input 
              name="legitime" 
              id="non-legitime" 
              value="Non" 
              className="form-check-input" 
              type="radio" 
              onChange={handleActeChange} 
              // VÉRIFIE le booléen: acteDecesData.legitime doit être false
              checked={acteDecesData. === false} 
            />
            <label htmlFor="non-legitime" className="form-check-label text-base text-gray-700 px-1">Non</label>
          </div> */}
        </div>
      </div>

      <InputField
        id="numeroActe" name="numActeDeces" type="text" placeholder="Numéro d'acte"
        value={acteDecesData.numActeDeces} onChange={handleActeChange} icon={faIdCard}
      />
      <InputField
        id="enfantNom" name="nomEnfant" type="text" placeholder="Nom de l'enfant"
        value={decesData.nomDecede} onChange={handleDecesChange} icon={faUser}
      />
      <InputField
        id="enfantPrenom" name="prenomEnfant" type="text" placeholder="Prénom de l'enfant"
        value={decesData.prenomDecede} onChange={handleDecesChange} icon={faUser}
      />
      <InputField
        id="enfantDateNaissance" name="dateNaissEnfant" type="date" placeholder="jj/mm/aaaa"
        value={decesData.dateNaissDecede} onChange={handleDecesChange} icon={faCalendar}
      />
      <InputField
        id="enfantLieuNaissance" name="lieuNaissEnfant" type="text" placeholder="Lieu de naissance"
        value={decesData.lieuNaissDecede} onChange={handleDecesChange} icon={faIdCard}
      />
      <InputField
        id="enfantHeureNaissance" name="heureNaissEnfant" type="time" placeholder="--:--"
        value={decesData.heureDeces} onChange={handleDecesChange} icon={faCalendarTimes}
      />
      <InputField
        id="dateDeces" name="dateDeces" type="date" placeholder="jj/mm/aaaa"
        value={decesData.dateDeces} onChange={handleDecesChange} icon={faCalendar}
      />
      <InputField
        id="causeDeces" name="causeDeces" type="text" placeholder="Cause du déces"
        value={decesData.causeDeces} onChange={handleDecesChange} icon={faUser}
      />
      <InputField
        id="adrDecede" name="adrDecede" type="text" placeholder="Adresse du décedé"
        value={decesData.adrDecede} onChange={handleDecesChange} icon={faLocation}
      />

      {/* Champ Sexe (fonctionnait déjà, laissé pour complétude) */}
      <div className="mt-4">
        <div className="flex justify-start">
          <label className="font-bold text-gray-800">Sexe</label>
        </div>
        <div className="form-group flex space-x-4 mt-2">
          <div className="form-check">
            <input name="sexeEnfant" id="masculin" value="masculin" className="form-check-input" type="radio" onChange={handleDecesChange} checked={decesData.sexeDecede === 'masculin'} />
            <label htmlFor="masculin" className="form-check-label text-base text-gray-700 px-1">Masculin</label>
          </div>
          <div className="form-check">
            <input name="sexeEnfant" id="feminin" value="feminin" className="form-check-input" type="radio" onChange={handleDecesChange} checked={decesData.sexeDecede === 'feminin'} />
            <label htmlFor="feminin" className="form-check-label text-base text-gray-700 px-1">Féminin</label>
          </div>
        </div>
      </div>

    </>
  );
}