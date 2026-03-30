import React from 'react';
import { faUser, faPhone, faEnvelope, faCalendar, faIdCard } from '@fortawesome/free-solid-svg-icons';
import { useFormContext } from '../../pages/Naissance/Context/FormContext';
import InputField from '../InputField';


export default function FormulairePere() {
  const { state, dispatch } = useFormContext();
  const { pereData } = state;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    dispatch({ 
        type: 'SET_PERE_DATA', 
        payload: { [name]: type === 'checkbox' ? checked : value } 
    });
  };
  
  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'SET_PERE_DATA', payload: { vivant: e.target.value === 'oui' } });
  };
  
  return (
    <>
      <h1 className='text-xl font-semibold text-gray-800'>A propos du père</h1>
      <hr className='text-gray-300 my-2' />
      
      <InputField
        id="nomPers" name="nomPers" type="text" placeholder="Nom du père"
        value={pereData.nomPers} onChange={handleChange} icon={faUser}
      />
      <InputField
        id="prenomPers" name="prenomPers" type="text" placeholder="Prénom du père"
        value={pereData.prenomPers} onChange={handleChange} icon={faUser}
      />
      <InputField
        id="profPers" name="profPers" type="text" placeholder="Profession du père"
        value={pereData.profPers} onChange={handleChange} icon={faUser}
      />
      <InputField 
        id='dateNaissPers' name='dateNaissPers' type='date' placeholder='jj/mm/aaaa'
        value={pereData.dateNaissPers} onChange={handleChange} icon={faCalendar}
      />
      <InputField
        id='lieuNaissPers' name='lieuNaissPers' type='text' placeholder='Lieu de naissance du père'
        value={pereData.lieuNaissPers} onChange={handleChange} icon={faUser}
      />
      <InputField 
        id='adressePers' name='adressePers' type='text' placeholder='Adresse du père'
        value={pereData.adressePers} onChange={handleChange} icon={faUser}
      />
      <InputField
        id='agePers' name='agePers' type='number' placeholder="Âge du père"
        value={pereData.agePers} onChange={handleChange} icon={faUser}
      />

      <div className="mt-4">
        <div className="flex justify-start">
            <label className="font-bold text-gray-800">Est-il encore vivant</label>
        </div>
        <div className="form-group flex space-x-4 mt-2">
          <div className="form-check">
            <input name="vivant" id="vivant-oui" value="oui" className="form-check-input" type="radio" onChange={handleRadioChange} checked={pereData.vivant === true} />
            <label htmlFor="vivant-oui" className="form-check-label text-base text-gray-700 px-1">Oui</label>
          </div>
          <div className="form-check">
            <input name="vivant" id="vivant-non" value="non" className="form-check-input" type="radio" onChange={handleRadioChange} checked={pereData.vivant === false} />
            <label htmlFor="vivant-non" className="form-check-label text-base text-gray-700 px-1">Non</label>
          </div>
        </div>
      </div>
    </>
  );
}