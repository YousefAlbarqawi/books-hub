import React, {useState, useEffect} from 'react'
import "./styles/CreateBookForm.css"
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useLocation, useParams } from "react-router-dom";

export default function EditBookForm() {
  const [bookName, setBookName] = useState();
  const [bookContent, setBookContent] = useState();
  const handleUpdate = () => {
    const form = document.getElementById("form");
    form.submit();
  }
  const query = new URLSearchParams(useLocation().search);
  let { id } = useParams();
  useEffect(() => {
    const dataBookName = query.get("bookName");
    const dataBookContent = query.get("bookContent");
    setBookName(dataBookName);
    setBookContent(dataBookContent);
  })
  
    return (
      <div className='CreateBookForm'>
            <Box
                component="form"
                sx={{
                    '& > :not(style)': { m: 1, width: '25ch' },
                }}
                noValidate
                autoComplete="off"
                className='formContainer'
            >
              <form action={`/api/book/edit/${id}`} method="post" id="form">
                <TextField id="outlined-basic" label="Your book name:" variant="outlined" className='newBookName' value={bookName}  required/>
                  <TextField
                      id="outlined-multiline-static"
                      label="Enter your book content"
                      multiline
                      className='newBookContent'
                      rows={17}
                      name="updatedBookContent"
                      defaultValue={bookContent}
                      required
                  />
                  <Button variant="contained" color="success" onClick={handleUpdate}>Update</Button>
              </form>
            </Box>
      </div>
    )
  }
