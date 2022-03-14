import React from 'react'
import SingleBook from "./SingleBook"
import "./styles/BooksHub.css"

export default function BooksHub(props) {
    return (
        <div className='BooksHub'>
            <div className='booksContainer'>
              {props.books.map((b) => {
              return <SingleBook bookName={b.bookName} authName={b.auth.username} key={b.bookName} id={b._id} showAuth/>
              })}
            </div>
        </div> 
    )
}
