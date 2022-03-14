import React, {useEffect, useState} from 'react'
import axios from 'axios'
import SingleBook from "./SingleBook"


export default function MyBooks(props) {
  const [books, setBooks] = useState()
  useEffect(async () => {
      const response = await axios.get("/api/mybooks")
      setBooks(response.data.books)
  })
  return (
    <div className='MyBooks BooksHub'>
      <div className='booksContainer'>
        {books && books.map((b) => {
              return <SingleBook bookName={b.bookName} key={b.bookName} id={b._id} removeAble/>
        })}
      </div>
    </div>
  )
}
