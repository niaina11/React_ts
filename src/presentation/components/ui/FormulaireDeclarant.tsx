import React from 'react';
import { faUser,  faCalendar } from '@fortawesome/free-solid-svg-icons';
import { useFormContext } from '../../pages/Naissance/Context/FormContext';
import InputField from '../InputField';

export default function FormulaireDeclarant() {
  const { state, dispatch } = useFormContext();
  const { declarantData } = state;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'SET_DECLARANT_DATA', payload: { [e.target.name]: e.target.value } });
  };

  return (
    <>
      <h1 className='text-xl font-semibold text-gray-800'>A propos des Declarants</h1>
      <hr className='text-gray-300 my-2' />
      
      <InputField
        id="nomPers" name="nomPers" type="text" placeholder="Nom du Declarant"
        value={declarantData.nomPers} onChange={handleChange} icon={faUser}
      />
      <InputField
        id="prenomPers" name="prenomPers" type="text" placeholder="Prénom du Declarant"
        value={declarantData.prenomPers} onChange={handleChange} icon={faUser}
      />
      <InputField
        id="profPers" name="profPers" type="text" placeholder="Profession du Declarant"
        value={declarantData.profPers} onChange={handleChange} icon={faUser}
      />
      <InputField 
        id='dateNaissPers' name='dateNaissPers' type='date' placeholder='jj/mm/aaaa'
        value={declarantData.dateNaissPers} onChange={handleChange} icon={faCalendar}
      />
      <InputField
        id='lieuNaissPers' name='lieuNaissPers' type='text' placeholder='Lieu de naissance du Declarant'
        value={declarantData.lieuNaissPers} onChange={handleChange} icon={faUser}
      />
      <InputField 
        id='adressePers' name='adressePers' type='text' placeholder='Adresse du Declarant'
        value={declarantData.adressePers} onChange={handleChange} icon={faUser}
      />
      <InputField
        id='agePers' name='agePers' type='number' placeholder="Âge du Declarant"
        value={declarantData.agePers} onChange={handleChange} icon={faUser}
      />
    </>
  );
}