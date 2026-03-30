import React from 'react';
import { faIdCard, faUser, faCalendarTimes, faCalendar } from '@fortawesome/free-solid-svg-icons';
import InputField from '../../../components/InputField';
import { useFormContext } from '../Context/FormContext';

export default function FormulaireEnfant() {
  const { state, dispatch } = useFormContext();
  const { enfantData, acteData } = state;

  // 1. GESTIONNAIRE POUR LES DONNÉES DE L'ENFANT (y compris JUMEAU)
  const handleEnfantChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    let value: string | boolean = e.target.value;

    // 🛑 LOGIQUE DE CONVERSION POUR LE CHAMP 'jumeau' (booléen)
    if (name === 'jumeau') {
      // Si la valeur reçue est 'jumeau', on stocke true (est jumeau)
      // Si la valeur est 'unique', on stocke false (n'est pas jumeau)
      value = e.target.value === 'jumeau';
    }

    dispatch({ type: 'SET_ENFANT_DATA', payload: { [name]: value } });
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
      <h1 className='text-xl font-semibold text-gray-800'>A propos de l'enfant</h1>
      <hr className='text-gray-300 my-2' />

      {/* Champ de légitimité */}
      <div className="mt-4">
        <div className="flex justify-start">
          <label className="font-bold text-gray-800">Légitimité</label>
        </div>
        <div className="form-group flex space-x-4 mt-2">
          <div className="form-check">
            <input 
              name="legitime" 
              id="oui-legitime" 
              value="Oui" 
              className="form-check-input" 
              type="radio" 
              onChange={handleActeChange} 
              // VÉRIFIE le booléen: acteData.legitime doit être true ou false
              checked={acteData.legitime === true} 
            />
            <label htmlFor="oui-legitime" className="form-check-label text-base text-gray-700 px-1">Oui</label>
          </div>
          <div className="form-check">
            <input 
              name="legitime" 
              id="non-legitime" 
              value="Non" 
              className="form-check-input" 
              type="radio" 
              onChange={handleActeChange} 
              // VÉRIFIE le booléen: acteData.legitime doit être false
              checked={acteData.legitime === false} 
            />
            <label htmlFor="non-legitime" className="form-check-label text-base text-gray-700 px-1">Non</label>
          </div>
        </div>
      </div>

      <InputField
        id="numeroActe" name="numActeNaiss" type="text" placeholder="Numéro d'acte"
        value={acteData.numActeNaiss} onChange={handleActeChange} icon={faIdCard}
      />
      <InputField
        id="enfantNom" name="nomEnfant" type="text" placeholder="Nom de l'enfant"
        value={enfantData.nomEnfant} onChange={handleEnfantChange} icon={faUser}
      />
      <InputField
        id="enfantPrenom" name="prenomEnfant" type="text" placeholder="Prénom de l'enfant"
        value={enfantData.prenomEnfant} onChange={handleEnfantChange} icon={faUser}
      />
      <InputField
        id="enfantDateNaissance" name="dateNaissEnfant" type="date" placeholder="jj/mm/aaaa"
        value={enfantData.dateNaissEnfant} onChange={handleEnfantChange} icon={faCalendar}
      />
      <InputField
        id="enfantHeureNaissance" name="heureNaissEnfant" type="time" placeholder="--:--"
        value={enfantData.heureNaissEnfant} onChange={handleEnfantChange} icon={faCalendarTimes}
      />
      <InputField
        id="enfantLieuNaissance" name="lieuNaissEnfant" type="text" placeholder="Lieu de naissance"
        value={enfantData.lieuNaissEnfant} onChange={handleEnfantChange} icon={faIdCard}
      />

      {/* Champ Sexe (fonctionnait déjà, laissé pour complétude) */}
      <div className="mt-4">
        <div className="flex justify-start">
          <label className="font-bold text-gray-800">Sexe</label>
        </div>
        <div className="form-group flex space-x-4 mt-2">
          <div className="form-check">
            <input name="sexeEnfant" id="masculin" value="masculin" className="form-check-input" type="radio" onChange={handleEnfantChange} checked={enfantData.sexeEnfant === 'masculin'} />
            <label htmlFor="masculin" className="form-check-label text-base text-gray-700 px-1">Masculin</label>
          </div>
          <div className="form-check">
            <input name="sexeEnfant" id="feminin" value="feminin" className="form-check-input" type="radio" onChange={handleEnfantChange} checked={enfantData.sexeEnfant === 'feminin'} />
            <label htmlFor="feminin" className="form-check-label text-base text-gray-700 px-1">Féminin</label>
          </div>
        </div>
      </div>

      {/* Champ Statut de l'enfant (Jumeau/Unique) */}
      <div className="mt-4">
        <div className="flex justify-start">
          <label className="font-bold text-gray-800">Enfant est :</label>
        </div>
        <div className="form-group flex space-x-4 mt-2">
          <div className="form-check">
            <input 
              name="jumeau" 
              id="unique" 
              value="unique" 
              className="form-check-input" 
              type="radio" 
              onChange={handleEnfantChange} 
              // VÉRIFIE le booléen: false si Unique
              checked={enfantData.jumeau === false} 
            />
            <label htmlFor="unique" className="form-check-label text-base text-gray-700 px-1">Unique</label>
          </div>
          <div className="form-check">
            <input 
              name="jumeau" 
              id="jumeau" 
              value="jumeau" 
              className="form-check-input" 
              type="radio" 
              onChange={handleEnfantChange} 
              // VÉRIFIE le booléen: true si Jumeau
              checked={enfantData.jumeau === true} 
            />
            <label htmlFor="jumeau" className="form-check-label text-base text-gray-700 px-1">Jumeau</label>
          </div>
        </div>
      </div>
    </>
  );
}