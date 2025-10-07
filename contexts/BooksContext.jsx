import {createContext, useState, useEffect} from 'react'
export const BooksContext = createContext()

export function BooksProvider ({children})
{
   const [books, setBooks]    = useState([])
   const {user} = useUser()

   async function fetchBooks(){
     try{
         const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [
                Query.equal('userid', user.$id)
            ]
         )
         setBooks(response.documents)
        //console.log(response.documents)
     }
     catch(error)
     {
      console.error(error.message)
     }

   }
async function fetchBookById(id){
     //console.log('fetch book',id)
     try{
           //console.log('fetch book', id)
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

async function createBook(data){
     try{
          //console.log('data', data)
          const newBook = await databases.createDocument(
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
async function deleteBook(id){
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
      fetchBooks()

      unsubscribe = client.subscribe(channel, (response) => {
        const { payload, events } = response
        //console.log(events)

        if (events[0].includes("create")) {
          setBooks((prevBooks) => [...prevBooks, payload])
        }

        if (events[0].includes("delete")) {
          setBooks((prevBooks) => prevBooks.filter((book) => book.$id !== payload.$id))
        }
      })

    } else {
      setBooks([])
    }

    return () => {
      if (unsubscribe) unsubscribe()
    }

  }, [user])

  return (
    <BooksContext.Provider 
      value={{ books, fetchBooks, fetchBookById, createBook, deleteBook }}
    >
      {children}
    </BooksContext.Provider>
  )
}