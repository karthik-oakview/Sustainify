import {createContext, useState, useEffect,useRef} from 'react'
import { databases, client } from '../lib/appwrite'
import { ID, Permission, Query, Role } from 'react-native-appwrite'
import { useUser } from '../hooks/useUser'
const DATABASE_ID = '688bfa470006fe802e8c'
const COLLECTION_ID = '68968bfe00234fb5e821'
export const TipsContext = createContext()

export function TipsProvider ({children})
{
   const [Tips, setTips]    = useState([])

   const {user} = useUser()
   const hasFetched = useRef(false); // Prevent double fetching
   const [loading, setLoading] = useState(false)   

  /* async function fetchTips(){
     try{
         const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [
                Query.equal('userid', user.$id)
            ]
         )
         setTips(response.documents)
        console.log(response.documents)
     }
     catch(error)
     {
      console.error(error.message)
     }

   }*/
async function fetchTipById(id){
     //console.log('fetch Tip',id)
     try{
           //console.log('fetch Tip', id)
           const response = await databases.getDocument(
                    DATABASE_ID,
                    COLLECTION_ID,
                    id
           )
          return response

     }
     catch(error)
     {
      console.error(error.message)
     }

   }

async function fetchTip(){

 try {
                const today = new Date();
                const start = new Date(today.getFullYear(), 0, 0);
                const diff = today - start;
                const oneDay = 1000 * 60 * 60 * 24;
                const dayOfYear = Math.floor(diff / oneDay); // 1 to 366
                const allTips = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                 [Query.limit(366)] // Limit to your max number of tips
                   );

                 // 2. Pick random index
               if (allTips.documents.length > 0) {
                const randomIndex = Math.floor(Math.random() * allTips.documents.length);
                setTips(allTips.documents[randomIndex]);
            }
                
            } catch (error) {
                console.error("Error fetching tip:", error);
            } finally {
                setLoading(false);
            }

}

async function createTip(data){
     try{
          //console.log('data', data)
          const newTip = await databases.createDocument(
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
     }
     catch(error)
     {
     
      console.error(error.message)
     }

   }
async function deleteTip(id){
     try{
        await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, id)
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

      if (!hasFetched.current) {
            hasFetched.current = true;
            fetchTip();
       }  
     // fetchTips()

      unsubscribe = client.subscribe(channel, (response) => {
        const { payload, events } = response
        //console.log(events)

        if (events[0].includes("create")) {
          setTips((prevTips) => [...prevTips, payload])
        }

        if (events[0].includes("delete")) {
          setTips((prevTips) => prevTips.filter((Tip) => Tip.$id !== payload.$id))
        }
        console.log('load 1')
        
      })

    } else {
      setTips([])
    }

    return () => {
      if (unsubscribe) unsubscribe()
    }

  }, [user])

  return (
    <TipsContext.Provider 
      value={{ Tips, fetchTipById, createTip, deleteTip, fetchTip }}
    >
      {children}
    </TipsContext.Provider>
  )
}