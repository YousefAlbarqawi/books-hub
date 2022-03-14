import React, {useEffect, useState}  from 'react'
import BooksHub from './BooksHub';
import './styles/App.css';
import Register from './Register';
import Login from './Login';
import LogOut from './Logout';
import CreateBookForm from "./CreateBookForm"
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Alert from '@mui/material/Alert';
import axios from "axios"
import NavBar from './NavBar';
import ShowBook from "./ShowBook"
import EditBookForm from "./EditBookForm"
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import MyBooks from './MyBooks';


function App() {
  const [open, setOpen] = useState(false);
  const [snackBarMSG, setSnackBarMSG] = useState("")
  const [books, setBooks] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState()
  const [userInfo, setUserInfo] = useState("Anonymous")


  useEffect(async () => {
    const response = await axios.get("/api/books")
    setBooks(response.data.books)
    const response2 = await axios.post("/api/isLoggedIn")
    setIsLoggedIn(response2.data.isLoggedIn)
    if(isLoggedIn) {
      const response3 = await axios.get("/api/userInfo")
      setUserInfo(response3.data.user)
    }
    
  })

  const handleOpenEvent = (MSG) => {
    setOpen(true);
    setSnackBarMSG(MSG)
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  const action = (
    <React.Fragment>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );
  return (
    <div>
    <Router>
      <NavBar isLoggedIn={isLoggedIn} userInfo={userInfo}/>
      <Routes>
        <Route exact path="/" element={<BooksHub books={books}/>}/>
        <Route exact path="/register" element={<Register />} />
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/logout" element={<LogOut handleOpenEvent={handleOpenEvent}/>} />
        <Route exact path="/book/new" element={<CreateBookForm />} />
        <Route exact path="/book/:id" element={<ShowBook />} />
        <Route exact path='/mybooks' element={<MyBooks />} />
        <Route exact path="/book/edit/:id" element={<EditBookForm />}/>
      </Routes>
    </Router>
    <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message="Note archived"
        action={action}
        
      > 
      <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }} style={{backgroundColor: "rgb(112, 224, 112)", color: "white"}}>
          {snackBarMSG}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default App;
