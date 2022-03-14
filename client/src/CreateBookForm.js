import React from 'react'
import "./styles/CreateBookForm.css"
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function CreateBookForm() {
  const handleSubmit = () => {
    const form = document.getElementById("form")
    form.submit()
  }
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
              <form action='/api/book/new' method="post" id="form">
                <TextField id="outlined-basic" label="Your book name:" variant="outlined" className='newBookName' name="bookName" required/>
                  <TextField
                      id="outlined-multiline-static"
                      label="Enter your book content"
                      multiline
                      className='newBookContent'
                      rows={17}
                      name="bookContent"
                      required
                  />
                  <Button variant="contained" color="success" onClick={handleSubmit}>Submit</Button>
              </form>
            </Box>
      </div>
    )
  }
