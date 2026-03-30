import React from 'react';
import { faUser, faCalendar, faCalendarTimes } from '@fortawesome/free-solid-svg-icons';
import { useFormContext } from '../../pages/Naissance/Context/FormContext';
import InputField from '../InputField';

export default function FormulaireDeclaration() {
  const { state, dispatch } = useFormContext();
  const { declarantData } = state;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    dispatch({ type: 'SET_DECLARANT_DATA', payload: { [e.target.name]: value } });
  };
  
  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'SET_DECLARANT_DATA', payload: { present: e.target.value === 'oui' } });
  };

  return (
    <>
      <h1 className='text-xl font-semibold text-gray-800'>A propos de la declaration</h1>
      <hr className='text-gray-300 my-2' />
      
      <InputField
        id="lien" name="lien" type="text" placeholder="Lien du Declaration avec l'enfant"
        value={declarantData.lien} onChange={handleChange} icon={faUser}
      />
      <InputField 
        id='dateDecNaiss' name='dateDecNaiss' type='date' placeholder='jj/mm/aaaa'
        value={declarantData.dateDecNaiss} onChange={handleChange} icon={faCalendar}
      />
      <InputField
        id='heureDecNaiss' name='heureDecNaiss' type='time' placeholder='hh:mm'
        value={declarantData.heureDecNaiss} onChange={handleChange} icon={faCalendarTimes}
      />
      <div className="mt-4">
        <div className="flex justify-start">
            <label className="font-bold text-gray-800">Présent à l'accouchement ?</label>
        </div>
        <div className="form-group flex space-x-4 mt-2">
          <div className="form-check">
            <input name="present" id="present-oui" value="oui" className="form-check-input" type="radio" onChange={handleRadioChange} checked={declarantData.present === true} />
            <label htmlFor="present-oui" className="form-check-label text-base text-gray-700 px-1">Oui</label>
          </div>
          <div className="form-check">
            <input name="present" id="present-non" value="non" className="form-check-input" type="radio" onChange={handleRadioChange} checked={declarantData.present === false} />
            <label htmlFor="present-non" className="form-check-label text-base text-gray-700 px-1">Non</label>
          </div>
        </div>
      </div>
    </>
  );
}