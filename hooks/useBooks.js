import {useContext } from 'react'
import { BooksContext } from '../contexts/BooksContext'


export function useBooks(){

  const context = useContext(BooksContext)
  //console.log('context',context)
  if (!context){
         throw new Error("useBooks must be used within a BooksProvider")
  }
  return context 

}