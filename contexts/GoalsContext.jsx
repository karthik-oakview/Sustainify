import {createContext, useState, useEffect} from 'react'
import { databases, client, functions } from '../lib/appwrite'
import { ID, Permission, Query, Role } from 'react-native-appwrite'
import { useUser } from '../hooks/useUser'
const DATABASE_ID = '688bfa470006fe802e8c'
const COLLECTION_ID = '68915007003db6ea9563'
export const GoalsContext = createContext()

export function GoalsProvider ({children})
{
   const [Goals, setGoals]    = useState([])
   const {user} = useUser()

   async function fetchGoals(){
     try{
         const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [
                Query.equal('userid', user.$id)
            ]
         )
         setGoals(response.documents)
        //console.log(response.documents)
     }
     catch(error)
     {
      console.error(error.message)
     }

   }
async function fetchGoalById(id){
     //console.log('fetch Goal',id)
     //const response=null
     try{
          // console.log('fetch Goal', id)
          // if (id){
           //console.log(' fetch goal by id', id) 
           const response = await databases.getDocument(
                    DATABASE_ID,
                    COLLECTION_ID,
                    id
           )
          //console.log('response', response)
          return response
     }
     catch(error)
     {
      console.error(error.message)
      console.log(error.message)
     }

   }

async function createGoal(data){
     try{
          //console.log('data', data)
          const newGoal = await databases.createDocument(
               DATABASE_ID,
               COLLECTION_ID,
               ID.unique(),
               {...data, userid: user.$id},
               [
                 Permission.read(Role.user(user.$id)),
                 Permission.update(Role.user(user.$id)),
                 Permission.delete(Role.user(user.$id)),
               ]
          )
          console.log('goal document created')
     }
     catch(error)
     {
        console.error('error while creating goals')
        console.error(error.message)
     }

   }

async function updateGoal(id,status){
    try {
      //console.log("update goal", id)
      await databases.updateDocument(
        DATABASE_ID, COLLECTION_ID, id,
        { status: status } // field in your DB
      );
      alert("Goal updated successfully ✅");
    } catch (err) {
      console.error("Error updating goal:", err);
      alert("Failed to update goal ❌");
    }
  };   
async function deleteGoal(id){
     try{
        await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, id)
        alert("Goal deleted successfully ✅");
     }
     catch(error)
     {
      console.error(error.message)
     }

   }

     useEffect(() => {
    let unsubscribe
    const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`

    if (user) {
      fetchGoals()

      console.log('goals load')
      unsubscribe = client.subscribe(channel, (response) => {
        const { payload, events } = response
        //console.log(events)
        
        if (events[0].includes("create")) {
          setGoals((prevGoals) => [...prevGoals, payload])
        }

        if (events[0].includes("delete")) {
          setGoals((prevGoals) => prevGoals.filter((Goal) => Goal.$id !== payload.$id))
        }
      })

    } else {
      setGoals([])
    }

    return () => {
      if (unsubscribe) unsubscribe()
    }

  }, [user])

  return (
    <GoalsContext.Provider 
      value={{ Goals, fetchGoals, fetchGoalById, createGoal, deleteGoal, updateGoal }}
    >
      {children}
    </GoalsContext.Provider>
  )
}