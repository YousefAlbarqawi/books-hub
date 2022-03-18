import React, {useEffect, useState} from 'react'
import axios from "axios"
import SingleBook from "./SingleBook"


export default function FavBooks(props) {
    const [books, setBooks] = useState()
    useEffect(async () => {
        const response = await axios.post("/api/isLoggedIn")
        if(!response.data.isLoggedIn) {
          window.location.href = "/login"
        }
        const response2 = await axios.get("/api/books/fav")
        setBooks(response2.data.books)
    }, [])
  return (
    <div className='FavBooks booksContainer'>
        {books && books.map((b) => {
            return <SingleBook bookName={b.bookName} key={b.bookName} id={b._id} favRemoveAble/>
        })}
    </div>
  )
}
