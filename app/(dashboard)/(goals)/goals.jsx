import { StyleSheet, FlatList, Pressable, RefreshControl, Image } from 'react-native'
import { useGoals } from '../../../hooks/useGoals'
import { Colors } from '../../../constants/Colors'
import { useFocusEffect } from "@react-navigation/native";
import { useEffect, useCallback } from 'react'
//themed compoonents
import Spacer from "../../../components/Spacer"
import ThemedText from "../../../components/ThemedText"
import ThemedView from "../../../components/ThemedView"
import ThemedTextInput from "../../../components/ThemedTextInput"
import ThemedButton from "../../../components/ThemedButton"
import ThemedCard from '../../../components/ThemedCard'

import { useRouter } from 'expo-router'

// This screen shows the list of goals of the user with goal status
// User can click on each goal to view and edit more details about the goal
const Goals = () => {

  console.log('in Goals.jsx')
  const {Goals,fetchGoals} = useGoals()
  const router = useRouter()
  const handleBack = () => {
    router.push('/dashboard'); // go back to Dashboard
  };

  useFocusEffect(
    useCallback(() => {
      console.log('refresh goals')
      fetchGoals(); // Refresh goals whenever screen is focused
    }, [])
  );
  // image shown on the screen by category for each goal displayed
 const categoryIcons = {
  Food: require("../../../assets/img/food.png"),
  Transportation: require("../../../assets/img/transport.png"),
  Water: require("../../../assets/img/water.png"),
  Energy: require("../../../assets/img/energy.png"),
  'Waste Reduction': require("../../../assets/img/trash-can.png"),
  Lifestyle: require("../../../assets/img/lifestyle.png"),
  Nature: require("../../../assets/img/landscape.png"),
  
   };
    
  console.log('in Goals.jsx')

  
  return (

    <ThemedView style={styles.container} safe={true}>
     {/* Back button */}
      <ThemedButton style={styles.backButton} onPress={handleBack}>
        <ThemedText style={styles.backButtonText}>← Back to Dashboard</ThemedText>
      </ThemedButton>

      <ThemedText title={true} style={styles.heading}>
        Your Current Goals
      </ThemedText>
      <Spacer/>
      <FlatList
           data={Goals}
           keyExtractor={(item)=> item.$id}
           contentContainerStyle={styles.list}
           renderItem={({item})=> (
              <Pressable onPress={() => router.push(`./${item.$id}`)}>
                  <ThemedCard style={styles.card}>
                           <ThemedText style={styles.title}> <Image
                          source={categoryIcons[item.category]}
                          style={{ width: 40, height: 40, marginRight: 8 }}
                          resizeMode="contain"
                         /> {item.title} </ThemedText>
                      <ThemedText > Goal Date {new Date(item.goal_date).toLocaleDateString("en-US", { 
                              year: "numeric", month: "short", day: "numeric" 
                              })} </ThemedText>
                        <ThemedText> {item.status} </ThemedText>      
                   </ThemedCard>

              </Pressable>

           )}
      />
    </ThemedView>
  )
}

export default Goals

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "stretch",
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
  list: {
    marginTop: 40
  },
  card: {
    width: "90%",
    marginHorizontal: "5%",
    marginVertical: 10,
    padding: 10,
    paddingLeft: 14,
    borderLeftColor: Colors.primary,
    borderLeftWidth: 4
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  backButton: {
    marginBottom: 20,
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignSelf: 'flex-start',
    elevation: 3,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
})