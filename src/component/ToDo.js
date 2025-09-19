import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';

import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

import Button from '@mui/material/Button';
import { useContext ,useState} from 'react';
import {ToDosContext } from '../Context/ToDosContext';
// component ToDo Delete Modal
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import {useToast} from '../Snackbars/ToastContext';
// import {  } from '../Snackbars/ToastContext';
// import Slide from '@mui/material/Slide';
// const open=true;
import TextField from '@mui/material/TextField';

export default function ToDo({ todo  ,showDelete}) {


const [showUpdateDialog,setShowUpdateDialog]=useState(false)
const [ UpdatedTodo,SetUpdatedTodo]=useState({
  title: todo.title,
    details: todo.details,
})
    const {todos,setTodos} = useContext(ToDosContext);
    //  local storage
const {showHideToast}= useToast();

    function handleChecClick(){
         const updatedTodos=todos.map((t)=>{
        if (t.id=== todo.id){
          // if(t.isCenpleted==true){
          //   t.isCenpleted =false
          // }else{
          //   t.isCenpleted==true
          // }

          t.isCenpleted =!t.isCenpleted
          
        }
        return t
      })
      setTodos(updatedTodos);
        localStorage.setItem("todos",JSON.stringify(updatedTodos));
 showHideToast("تم تحديد  المهمة بنجاح")
    }


    // Delete Modal
    function handleDeleteClick(){
        // setShowDeleteDialog(true)
        showDelete(todo)
    }
    
    function handleUpdatecloseClick(){
        setShowUpdateDialog(true)
    }
   

     function handleUpdateclose(){
        setShowUpdateDialog(false)
    }

    function handleUpdateConfirm(){
        const updatedTodos=todos.map((t)=>{
       if (t.id=== todo.id){
            return {...t, title: UpdatedTodo.title , details: UpdatedTodo.details}
       }else{
        return t
       }
         
        })
        setTodos(updatedTodos)
                    localStorage.setItem("todos",JSON.stringify(updatedTodos));
        setShowUpdateDialog(false)
  showHideToast("تم تعديل المهمة بنجاح")
    }
  return (
            <div>    
  

     {/* uupdate Dialog */}
<Dialog
      style={{direction: "rtl"}}
      onClose={handleUpdatecloseClick}
        open={showUpdateDialog}
        slots={{
        //   transition: Transition,
        }}
        keepMounted
        // onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
        maxWidth="xs"

      >
        <DialogTitle  >{"هل انتا متاكد من تعديل المهمة "} </DialogTitle>
        <DialogContent>
          <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="عنوان المهمة"
            //   type="email"
              fullWidth
              variant="standard"
                value={UpdatedTodo.title}
                onChange={(e)=>{
                    SetUpdatedTodo({...UpdatedTodo,title:e.target.value})
                }}

            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="تفاصيل المهمة"
            //   type="email"
              fullWidth
              variant="standard"
                value={UpdatedTodo.details}
                onChange={(e)=>{
                    SetUpdatedTodo({...UpdatedTodo,details:e.target.value})
                }}

            />


        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateclose} >اغلاق</Button>
          <Button onClick={handleUpdateConfirm} >  تاكيد</Button>
        </DialogActions>
      </Dialog>
{/* ..... */}
            <Card 
            className='todo-card'
            sx={{ 
                minWidth: 275 ,
                background: "#c294eeff" ,
                marginTop:"5px " ,
                height: "100px",
                }} >
            <CardContent>
                <Grid
                container 
                spacing={2}
                
                >
                
                <Grid 
                size={8} 
                style ={
                    {
                        textAlign: "right" ,
                        borderRadius: "5px",
                        color: "#fff",
                
                        }}>
                <Typography gutterBottom sx={{
                    color: 'text.secondary' ,
                    textAlign: "right", 
                    textDecoration: todo.isCenpleted ? "line-through" : "none"
                    }} 
                    variant="h5"
                    component="div"

                    >
                {todo.title}
                </Typography>
                {/* ... */}
                <Typography gutterBottom sx={{
                    color: 'text.secondary' ,
                    textAlign: "right" 
                    }} 
                    variant="h6"
                    component="div"
                    >
                {todo.details}
                </Typography>
                </Grid>
                <Grid 
                className={{Button}}
//                  direction="column"
//   spacing={0.5}
//   sx={{
//     justifyContent: "flex-start",
//     alignItems: "baseline",
//   }}
                size={4} 
                style ={
                    { 
                            height: "100%",
                        // borderRadius: "5px",
                        color: "#c79494ff",
                        display: "flex",
                            gap: "5px",
                            
                        }}
                        
                        >
                {/*  chacd Icon */}
                    <IconButton 
                        aria-label="delete"
                        size="large" 
                        className='icon-heaver'
                    sx={
                        { 
                            color:todo.isCenpleted ? "white": "#0a8f27ff",  
                            background:todo.isCenpleted ? "#0a8f27ff": "white", 
                            border: todo.isCenpleted ? "white": "#0a8f27ff",
                    }}
                    onClick={()=>{
                    
                    handleChecClick()

                    }}
                    
                    >
                    {/* ... */}
                    
                        <CheckIcon/>
                    </IconButton>
                    {/* / chacd Icon/ */}
                {/*  End add Icon */}
                {/* Update Button */}
                <IconButton
                 onClick={handleUpdatecloseClick}
                    aria-label="delete"
                    size="large"
                    className='icon-heaver'
                    sx={
                        { 
                            color: "#1c04f3ff", 
                            background:"white", 
                            border: "solid 1px #1c04f3ff"
                    }}>
                    {/* ... */}
                    
                        <AddIcon/>
                    </IconButton>
                {/*/ Update Button /*/}

                    {/* End delete Icon */}
                    {/* Delete Button */}
                    <IconButton 
                    aria-label="delete" 
                    size="large" 
                    className='icon-heaver'
                    sx={
                        { 
                            color: "#f70000ff", 
                            background:"white", 
                            border: "solid 1px #f70000ff"
                    }}
                  onClick={handleDeleteClick}   
                    >
                    {/* ... */}
                    
                        <DeleteIcon/>
                    </IconButton>
                </Grid>
            </Grid>
            
                
            
            </CardContent>
            
            </Card>
        </div>
  )
}