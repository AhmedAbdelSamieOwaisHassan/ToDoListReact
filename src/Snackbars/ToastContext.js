 
 import { createContext, useState ,useContext } from "react";
 
 import MySnackbars from "./MySnackbars";
     const ToastContext = createContext({});
// import { useContext, useMemo, useState, useEffect } from 'react';


  export const TostProvider = ({ children }) => { 
    
    const [open, setOpen] = useState(true);
  const [message, setmessage] = useState();
     function  showHideToast(message) {
    setOpen(true);
    setmessage(message);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
    return (
      <ToastContext.Provider value={{ showHideToast }}>
              <MySnackbars open={open} message={message}/>
      
        {children}
      </ToastContext.Provider>
    );
  };

    export const useToast = () =>{
     return   useContext(ToastContext);
    }