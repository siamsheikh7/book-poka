import React from 'react'
import ListBanner from '../../Components/ListBanner/ListBanner';
import ListShort from '../../Components/ListShort/ListShort';
import ListBookRead from '../../Components/ListBookRead/ListBookRead';

const ListedBook = () => {
  return (
    <div>
      <ListBanner/>
      <ListShort/>
      <ListBookRead/>
    </div>
  )
}

export default ListedBook;