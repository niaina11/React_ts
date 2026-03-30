import  { createContext, useReducer, useContext, Dispatch, ReactNode } from 'react';
import { FormAction, FormState } from '../../../../types/FormType';
import { formReducer, initialFormState } from '../Reducer/FormReducer';


// eslint-disable-next-line react-refresh/only-export-components
export const FormContext = createContext<{
  state: FormState;
  dispatch: Dispatch<FormAction>;
} | undefined>(undefined);

export const FormProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(formReducer, initialFormState);
  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFormContext = () => {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};