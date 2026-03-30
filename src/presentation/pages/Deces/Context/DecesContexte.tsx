import { createContext, Dispatch, ReactNode, useContext, useReducer } from "react";
import { FormDeces, FormDecesAction } from "../../../../types/DecesTypes";
import { formDecesReducer, initialFormDecesState } from "../Reducer/FormDecesReducer";

export const DecesContext = createContext<{
    state: FormDeces;
    dispatch: Dispatch<FormDecesAction>;
} | undefined>(undefined);

export const FormDecesProvider = ({children}: {children : ReactNode}) =>{
    const [state, dispatch] = useReducer(formDecesReducer, initialFormDecesState);
    return(
        <DecesContext.Provider value={{ state, dispatch}}>
            {children}
        </DecesContext.Provider>
    );
};

export const useDecesContext = () =>{
    const context = useContext(DecesContext);
    if(context === undefined){
        throw new Error('useFormContext must be used within a FormProvider')
    }
    return context
};