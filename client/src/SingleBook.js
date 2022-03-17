import React, {useState} from 'react'
import bookIMG from "./imgs/bookCover.jpg"
import {Link} from "react-router-dom"
import Button from "@mui/material/Button"
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from "@mui/icons-material/Edit"
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import axios from "axios"
import {Navigate} from "react-router-dom"
import Bookmark from "@mui/icons-material/Bookmark"
import "./styles/SingleBook.css"

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  height: 100,
  boxShadow: 24,
  borderRadius: "5px",
  p: 4,
};

export default function SingleBook(props) {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [url, setUrl] = useState()

  const confirmDelete = async () => {
     await axios.get(`/api/book/delete/${props.id}`)
  }
  const handleDelete = async (e) => {
    e.preventDefault()
    handleOpen()
  }
  const handleEdit = async (e) => {
    e.preventDefault()
    const response = await axios.get(`/api/book/edit/${props.id}`)
    setUrl(response.data.url)
  }
  const handleAddToFav = (e) => {
    e.preventDefault()
    window.location.href = `/api/book/addToFav/${props.id}`
  }
    return (
      <div className='SingleBook'>
        {url && <Navigate replace to={url}/>}
        <Link to={`/book/${props.id}`} className='SingleBook-link'>
          {props.addToFavOption ? 
            <div className='SingleBook-image-container'>
              <img src={bookIMG} className="SingleBook-img" alt="book cover"/>
              <div className='SingleBook-addToFav'><Bookmark onClick={handleAddToFav} className='SingleBook-bookmark'/></div>
            </div>
          :
            <img src={bookIMG} className="SingleBook-img" alt="book cover"/>
          }
          
          <h3 className='SingleBook-h3'>{props.bookName} {props.showAuth && <span style={{color: "rgb(88, 88, 88)", display: "block"}}>-By {props.authName}</span>}</h3>
          {props.removeAble && 
            <div className='SingleBook-icons-container'>
            <Button variant="contained" color="error" className='SingleBook-icon' onClick={handleDelete}><DeleteIcon /> </Button>
            <Button variant="contained" color="primary" className='SingleBook-icon' onClick={handleEdit}><EditIcon /> </Button>
            </div>}
        </Link>
        <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" style={{color: "black"}}>
            are you sure?
            <Button variant="contained" color="error" className='SingleBook-icon SingleBook-icon-margin' onClick={handleClose}>No </Button>
            <Button variant="contained" color="primary" className='SingleBook-icon SingleBook-icon-margin' onClick={confirmDelete}>Yes</Button>
          </Typography>
          
        </Box>
      </Modal>
      </div>
    )
}
