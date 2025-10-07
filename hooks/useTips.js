import {useContext } from 'react'
import { TipsContext } from '../contexts/TipsContext'


export function useTips(){

  const context = useContext(TipsContext)
  //console.log('context',context)
  if (!context){
         throw new Error("useTips must be used within a TipsProvider")
  }
  return context 

}