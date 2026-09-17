import React from 'react'
import Banner from '../../Components/Banner/Banner'
import BookCategory from '../../Components/BookCategory/BookCategory'
import Books from '../Books/Books'

const Home = () => {
  return (
    <div className='text-black mt-4'>
        <Banner/>
        <Books/>
    </div>
  )
}

export default Home