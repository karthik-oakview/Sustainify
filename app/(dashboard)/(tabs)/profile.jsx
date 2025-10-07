import { StyleSheet,Text } from 'react-native'
import Spacer from "../../../components/Spacer"
import ThemedText from "../../../components/ThemedText"
import ThemedView from "../../../components/ThemedView"
import ThemedButton from "../../../components/ThemedButton"

import { useUser } from '../../../hooks/useUser'

const Profile = () => {

  const {user, logout} = useUser()

  return (
    <ThemedView style={styles.container}>

      <ThemedText title={true} style={styles.heading}>
        {user.email}
      </ThemedText>
      <Spacer />

      <ThemedText>Welcome to Sustainify...</ThemedText>
      <Spacer />
      <ThemedButton onPress={logout} style={styles.button}>
         <Text style={{color: '#f2f2f2'}}>Logout </Text>
      </ThemedButton>
    </ThemedView>
  )
}

export default Profile

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
})