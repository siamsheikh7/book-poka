import React, { Suspense, useEffect, useState } from 'react'
import Book from '../Book/Book';

const Books = () => {
    const {allBooks,setAllBooks} = useState([]);
    
    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res=>res.json())
    //     .then(data=>{
    //        setAllBooks(data);
    //     })

    // },[])

    const bookPromise =fetch('./booksData.json').then(res=>res.json())

  return (
    <div className='mt-10'>
       
        <Suspense fallback={<span>Loading..</span>}>
         <Book bookPromise={bookPromise}></Book>

        </Suspense>
        
        

    </div>
  )
}

export default Books