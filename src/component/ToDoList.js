


import Container from '@mui/material/Container';
import * as React from 'react';

import Card from '@mui/material/Card';
// import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
// import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

import ToggleButton, { toggleButtonClasses } from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';
import { styled } from '@mui/material/styles';
// component ToDoList
import ToDo from './ToDo';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useToast } from '../Snackbars/ToastContext';
import { useState ,useContext ,useEffect ,useMemo} from 'react';
// component ToDo Delete Modal
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
// import { useContext } from 'react';
import {ToDosContext} from '../Context/ToDosContext';
import { v4 as uuidv4 } from 'uuid';
const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  gap: '2rem',
  [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
    },
  [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderLeft: `1px solid ${(theme.vars || theme).palette.divider}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
    {
      borderLeft: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`,
    },
}));


// Button 
const BootstrapButton = styled(Button)({
  boxShadow: 'none',
  textTransform: 'none',
  fontSize: 16,
  padding: '6px 12px',
  border: '1px solid',
  lineHeight: 1.5,
  backgroundColor: '#0063cc',
  borderColor: '#0063cc',
    width: '100px',
    height: '55px',
    marginTop: '10px',
    marginLeft: '10px',
  fontFamily: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  '&:hover': {
    backgroundColor: '#0069d9',
    borderColor: '#0062cc',
    boxShadow: 'none',
  },
  '&:active': {
    boxShadow: 'none',
    backgroundColor: '#0062cc',
    borderColor: '#005cbf',
  },
  '&:focus': {
    boxShadow: '0 0 0 0.2rem rgba(0,123,255,.5)',
  },
});
 


export default function ToDoList() {
 
//  localStorage.getItem
const {todos,setTodos} = useContext(ToDosContext);
 const {showHideToast} = useToast();
 
function handleAdClickd(){
  const NewTodo= {
  id:uuidv4(),
  title: TitleInput,
  details:"",
  isCenpleted: false
  }

  const UpdatedTodos=[...todos, NewTodo]
  setTodos(UpdatedTodos);
  localStorage.setItem("todos",JSON.stringify(UpdatedTodos));
   
  setTitleInput("");
  showHideToast("تمت اضافة المهمة بنجاح")
  }




useEffect(()=>{
// console.log("dskvnp");
const storageTodos= JSON.parse(localStorage.getItem("todos")) ?? [];
setTodos(storageTodos)
}, []);

   const [showDeleteDialog,setShowDeleteDialog]=useState(false)
   const [dialogTodo,setDialogTodo]=useState(null)
    const [TitleInput,setTitleInput]=useState("")
    const [alignment, setAlignment] = React.useState('left');
    const [displayedTodsType,setdisplayedTodsType]= useState("all")
    // function HandelCheckClick(todoId){
    
    // }
      const handleAlignment = (event, newAlignment) => {
        setAlignment(newAlignment);
      };

      function ChangeDisplyType(e){
       setdisplayedTodsType(e.target.value);
        
      }
      // function Arrays
// useMemo..
  const completadTodos =  useMemo(()=>{

    return  todos.filter((t)=>{
    console.log("calling completed todos");
    
    return  t.isCenpleted
  })
 }, [todos]);

  // function Arrays .....

  const NotCompletadTodos = useMemo(()=>{
  return   todos.filter((t)=>{
        console.log("calling Not  completed todos");

    return  !t.isCenpleted
  })
},[todos]);

  let todosToBeRendered=todos
  if(displayedTodsType ==="comleted"){
    todosToBeRendered = completadTodos
  }
  else if(displayedTodsType ==="comleted"){
 todosToBeRendered = completadTodos
  }
  else if(displayedTodsType ==="non-comleted"){
 todosToBeRendered = NotCompletadTodos

  }else{
    todosToBeRendered=todos
  }

     
      // Delete Modal
   function handleDeletecloseClick(){
        setShowDeleteDialog(false)
    }
    function OpenDeleteDialog(todo){
      setDialogTodo(todo)
      // alert(todo.id)
        setShowDeleteDialog(true)

    }
     function handleDeleteConfirm(){
      console.log(dialogTodo);
      
        const updatedTodo =todos.filter((t) => {
// // if(t.id=== todo.id){

// //     return false
// // }else{
// // return true
// // }
          return t.id !== dialogTodo.id
        })
    setTodos(updatedTodo)
            localStorage.setItem("todos",JSON.stringify(updatedTodo));
        setShowDeleteDialog(false)
  showHideToast("تم حذف المهمة بنجاح")
}
 const todoJsx = todosToBeRendered.map((t)=> {
        return <ToDo key={t.id} todo={t}  showDelete={OpenDeleteDialog} />
      })
    
  return (
    
    <>

       {/* Delete Modal */}
      
      
      <Dialog
      style={{direction: "rtl"}}
      onClose={handleDeletecloseClick}
        open={showDeleteDialog}
        slots={{
        //   transition: Transition,
        }}
        keepMounted
        // onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
        maxWidth="xs"

      >
        <DialogTitle  >{"هل انتا متاكد من حذف المهمة !"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description" >
            لن تستطيع استرجاع المهمة بعد حذفها
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeletecloseClick} >اغلاق</Button>
          <Button onClick={handleDeleteConfirm} >نعم, قم بالحذف</Button>
        </DialogActions>
      </Dialog>
    
  

     {/* /Delete  Modal/ */}
      <Container maxWidth="sm" Container >
           <Card sx={{ minWidth: 275 }} style={{maxHeight: '100vh', overflow: 'auto' , boxShadow: " 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)" }} className="card" >
      <CardContent className="container">
        <Typography gutterBottom sx={{ color: 'text.secondary' }} variant="h3" component="div">
           مهامي
        </Typography>
        <Divider variant="middle" />
        {/*  TogelBottunGroup */}
         <StyledToggleButtonGroup
              value={displayedTodsType}
            exclusive
              onChange={ChangeDisplyType}
            aria-label="text alignment"
                sx={{ mt: 2, mb: 2 }}
            size="large"
            fontFamily= "revert-layer " 
            color= "primary"
    >
      <ToggleButton value="all" >
        الكل
      </ToggleButton>
      <ToggleButton value="comleted" >
        منجزة
      </ToggleButton>
      <ToggleButton value="non-comleted" >
        غير منجزة
      </ToggleButton>
      
    </StyledToggleButtonGroup>
    {/*All ToDos  */}
    {todoJsx}
    {/*Inpot + Add button*/}
  <Grid container spacing={8} justifyContent={"center"} alignItems={"center"} >
        <Grid
       
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        marginTop={"10px"}
        // 
         >
         <Box sx={{ width: 320, maxWidth: '100%' }} >
            <TextField
             fullWidth label="عنوان المهمة "
              id="fullWidth"
              value={TitleInput}
              onChange={(e)=>{
                setTitleInput(e.target.value)


              }}
               />
         </Box>
        
        </Grid>
           <BootstrapButton 
           variant="contained"
            disableRipple 
            onClick={() =>{
            handleAdClickd()
            }}
            disabled={TitleInput.length === 0 }
           > 
              اضافة 
           </BootstrapButton>      
        </Grid>
    
      </CardContent>
      
    </Card>

      </Container>
  </>
  );
}