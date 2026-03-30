// src/components/InputField.tsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

interface InputFieldProps {
  id: string;
  name: string;
  type: string;
  placeholder: string;
  value: string | number | readonly string[] | undefined;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon: IconProp;
}

const InputField: React.FC<InputFieldProps> = ({ id, name, type, placeholder, value, onChange, icon }) => (
  <div className="flex mt-4 items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
    <FontAwesomeIcon icon={icon} color="black" className="px-1" />
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="block w-full py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
    />
  </div>
);

export default InputField;