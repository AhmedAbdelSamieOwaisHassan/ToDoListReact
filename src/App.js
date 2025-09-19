// import logo from './logo.svg';
import './App.css';
// npx create-react-app my-app
// cd my-app
// npm start
import ToDoList from './component/ToDoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import {ToDosContext} from './Context/ToDosContext';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import MySnackbars from '../src/Snackbars/MySnackbars';

// import {TostProvider} from '../src/Snackbars/TostProvider'
import { TostProvider, ToastContext } from '../src/Snackbars/ToastContext';
const theme = createTheme({
 typography:{
   fontFamily: [
      'revert-layer',
      
   ]
 },
    palette: {
    mode: 'light',
    
    primary: {
      main: '#d4d110ff',
    },
    // secondary: {
    //   main: '#dc004e',
    // },
  }
});

const initialTodos=[
  {
    id: uuidv4(),
    title:"قراءة الكتاب",
    details: "Front End",
    isCenpleted: false
  },
   {
    id: uuidv4(),
    title:"الجزء الاول من الكتاب  ",
    details: "Html",
    isCenpleted: false
  },
   {
    id: uuidv4(),
    title:" الجزءالثاني من الكتاب",
    details: "CSS",
    isCenpleted: false
  },

]

function App() {

   const [todos, setTodos] =useState(initialTodos);
 

  
 
  return (
    <ThemeProvider theme={theme}>
    <TostProvider>
    <div className="App" style={
      { 
        background: "#f7ebcbff", 
        display: "flex",
        justifyContent: "center" ,
        alignItems: "center" ,
        // height: "100vh",
        direction: "rtl",
        textAlign:"center",
fontFamily: "revert-layer"
        }}>
        <ToDosContext.Provider value={{todos,setTodos}}>

          <ToDoList />
        </ToDosContext.Provider>
      
    </div>
    </TostProvider>
    </ThemeProvider>
  );
}

export default App;
