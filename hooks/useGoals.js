import {useContext } from 'react'
import { GoalsContext } from '../contexts/GoalsContext'


export function useGoals(){

  const context = useContext(GoalsContext)
  //console.log('context',context)
  if (!context){
         throw new Error("useGoals must be used within a GoalsProvider")
  }
  return context 

}