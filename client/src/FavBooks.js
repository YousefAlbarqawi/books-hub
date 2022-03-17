import React, {useEffect, useState} from 'react'
import axios from "axios"
import SingleBook from "./SingleBook"


export default function FavBooks() {
    const [books, setBooks] = useState()
    useEffect(async () => {
        const response = await axios.get("/api/books/fav")
        setBooks(response.data.books)
    }, [])
  return (
    <div className='FavBooks booksContainer'>
        {books && books.map((b) => {
            return <SingleBook bookName={b.bookName} key={b.bookName} id={b._id} favRemoveAble/>
        })}
    </div>
  )
}
