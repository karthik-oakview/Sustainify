import { StyleSheet} from 'react-native'
import {Link} from 'expo-router'

//Themed components
import ThemedView from '../components/ThemedView'
import ThemedLogo from '../components/ThemedLogo'
import Spacer from '../components/Spacer'
import ThemedText from '../components/ThemedText'

//Home screen,   landing screen for the app before login

const Home = () => {
  //console.log("home 1")
  return (
    <ThemedView style={styles.container}>  
      <ThemedLogo />
      <Spacer/>

      <ThemedText style={styles.title} title={true}>Welcome to Sustainify!</ThemedText>
      <Spacer height={10}/>
       <ThemedText style={styles.message} >
             Track your impact! Make the world Better!
      </ThemedText>
       <Link href="/login" style={styles.link}>
          <ThemedText style={styles.linkText}> Login </ThemedText> 
          </Link>     
       <Link href="/register" style={styles.link}>
          <ThemedText style={styles.linkText}> Get Started if you are a new user</ThemedText> 
          </Link>       
      <Link href="/profile" style={styles.link}>
          <ThemedText style={styles.linkText}> View your Dashboard</ThemedText> 
          </Link>                         
    </ThemedView>
  )
  // console.log("home 12")
}

export default Home

const styles = StyleSheet.create({

  container:{
       flex:1,
       alignItems:'center',
       justifyContent:'center'
    },  
    title:{
        fontWeight:'bold',
        fontSize:30 
    },
    linkText:{
        textDecorationLine: 'underline',
    },
     message:{
        fontWeight:'bold',
        fontSize:15, 
        marginTop: 20,
        marginBottom: 40 
    },
    img:{
        marginVertical: 20,
    },

    link:{
      marginVertical:10,
      borderBottomWidth:1

   } 
})