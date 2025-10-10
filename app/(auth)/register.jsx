import { StyleSheet, Text, Keyboard, TouchableWithoutFeedback} from 'react-native'
import { Link } from 'expo-router'
import { useState } from 'react'
import { useUser } from '../../hooks/useUser'

//themed components.
import ThemedView from '../../components/ThemedView'
import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'
import { Colors } from '../../constants/Colors'

//register screen,  redirect to login if user already exists
const Register = () => {

  const [email,setEmail] = useState('')
   const [password,setPassword] = useState('')
   const [error, setError] = useState(null)
  const {user, register} = useUser()

  const handleSubmit = async () =>{
    setError(null)
    console.log('register handlesubmit')
    try{ 
     await register(email, password) 
     console.log('logged in user', user)
    
      }
    catch(error){
               
         setError(error.message)   
    }
   }

  return (

    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <Spacer/>
        <ThemedText title={true} style={styles.title}>
           Register For an Account 
        </ThemedText>

        <ThemedTextInput
         style={{width:'80%', marginBottom:20}}
         placeholder="Email"
         keyBoardType="email-address"
         onChangeText= {setEmail}
         value={email}
         />
         <ThemedTextInput
         style={{width:'80%', marginBottom:20}}
         placeholder="Password"
         onChangeText= {setPassword}
         value={password}
         secureTextEntry
         />
    
        <ThemedButton    onPress={handleSubmit}>
            <Text style={{color: '#f2f2f2'}}>Register</Text>
        </ThemedButton>
        <Spacer />

        {error  &&  <Text style={styles.error} > {error} </Text> }
    
        <Spacer height={100}/>
        <Link href='/login'>
           <ThemedText style={{textAlign:'center'}}>
             Login Instead
           </ThemedText>
        </Link>
      </ThemedView>

      </TouchableWithoutFeedback>
  )
}

export default Register

const styles = StyleSheet.create({
  container: {
     flex:1,
     justifyContent: "center",
     alignItems:"center"     
  },
  title:{
      textAlign: "center",
     fontsize:18,
     marginBottom:30

  },
error:{
   colors: Colors.warning,
   padding:10,
   backgroundColor: '#f5c1c8',
   borderColor: Colors.warning,
   borderwidth: 1,
   borderRadius: 6,
   marginHorizontal:10,

 }

})