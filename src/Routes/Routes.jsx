import React from 'react'
import { createBrowserRouter } from 'react-router';
import Root from '../Pages/Root/Root.jsx';
import ErrorPage from '../Pages/ErrorPage/ErrorPage.jsx';
import Home from '../Pages/Home/Home.jsx';
import ListedBook from '../Pages/ListedBook/ListedBook.jsx';
import PagesToRead from '../Pages/PagesToRead/PagesToRead.jsx';
import BooksDetails from '../Pages/BooksDetails/BooksDetails.jsx';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:  Root,
    errorElement: <ErrorPage/>,
    children:[
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path:"/list-book",
        Component: ListedBook
      },
      {
        path: '/pages-to-read',
        Component: PagesToRead
      },
      {
        path: '/booksDetails/:id',
        loader:()=>fetch('booksData.json'),
        Component: BooksDetails
      }
    ]
  },
]);
