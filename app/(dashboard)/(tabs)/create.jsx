import { StyleSheet,Text, TouchableWithoutFeedback, FlatList, TouchableOpacity, Keyboard, View} from 'react-native'
import { useGoals } from '../../../hooks/useGoals'
import { useRouter } from 'expo-router'
import React, {useState, useEffect} from 'react'
import { databases, client } from '../../../lib/appwrite'
import { ID, Permission, Query, Role } from 'react-native-appwrite'
import {ActivityIndicator} from 'react-native'

const DATABASE_ID = '688bfa470006fe802e8c'
const COLLECTION_ID = '68968bfe00234fb5e821'


//themed compoonents
import Spacer from "../../../components/Spacer"
import ThemedText from "../../../components/ThemedText"
import ThemedView from "../../../components/ThemedView"
import ThemedTextInput from "../../../components/ThemedTextInput"
import ThemedButton from "../../../components/ThemedButton"

const Create = () => {
  const [title, setTitle] = useState("")
  const [goal_date, setGoalDate] = useState(new Date())
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")

  const [impact, setImpact] = useState("")
  const [status, setStatus] = useState("Started")
  const [loading, setLoading] = useState(false)   
  const {createGoal} = useGoals()
  const router = useRouter()
  const [categories, setCategories] = useState([]);
  const [goalsByCategory, setGoalsByCategory] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    loadData();
    }, []);

    useEffect(() => {
    if (selectedGoal)
    {
    //console.log('selectedGoal')
    //console.log(selectedGoal.description) 
    setTitle(selectedGoal.title)
    setDescription(selectedGoal.description)
    setCategory(selectedGoal.category)
    setImpact(selectedGoal.impact)}
    
  }, [selectedGoal]);


    const  handleSubmit = async () => {
     console.log('button pressed') 
     //console.log(title)
     //console.log(goal_date)
     //console.log(description)
     if (!title.trim() || !goal_date.trim() || !description.trim) { 
       //console.log('null values')
       //console.log(title) 
       //console.log(goal_date) 
       //console.log(description) 
      return
     }
     //console.log('create')

     //setLoading(true)
     console.log("in Create.jsx")
     //console.log(goal_date)
    
     await createGoal({goal_date,title,description,impact, status,category})

     //reset fields
     setTitle("")
     setGoalDate(new Date())
     setDescription("")
     setCategory("")
     setImpact("")
     setStatus("Started")
     //redirect 
     //router.replace('/goals')
     router.navigate('/goals')
     // reset loading state
     setLoading(false)
 
  }
   const loadData = async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,   // replace with your database ID
        COLLECTION_ID, // replace with your tips collection ID
        []
      );

      // Group goals by category and keep impact_percent
      const categoryMap = {};
      response.documents.forEach((doc) => {
        const category = doc.category;
        const goal = doc.title;
        const impact = doc.impact || 0
        const description = doc.description;

        if (!categoryMap[category]) {
          categoryMap[category] = [];
        }
        categoryMap[category].push({ title: goal, impact, description, category });
      });

      setCategories(Object.keys(categoryMap));
      setGoalsByCategory(categoryMap);
      setLoading(false);
    } catch (error) {
      console.error("Error loading tips:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#4caf50" />
      </View>
    );
  }
  return (

    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

    <ThemedView style={styles.container}>
  {!selectedCategory ? (
        <>
          <Text style={styles.header}>Select a Category</Text>
          <FlatList 
            style={styles.flatList}
            data={categories}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.button}
                onPress={() => setSelectedCategory(item)}
              >
                <Text style={styles.buttonText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </>
      ) : (
        <>
          <Text style={styles.header}>Select a Goal from "{selectedCategory}"</Text>
          <FlatList
            style={styles.flatList}
            data={goalsByCategory[selectedCategory]}
            keyExtractor={(item) => item.title}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.button,
                  selectedGoal?.title === item.title && styles.buttonSelected
                ]}
                onPress={() => setSelectedGoal(item)}
              >
                <Text
                  style={[
                    styles.buttonText,
                    selectedGoal?.title === item.title && styles.buttonTextSelected
                  ]}
                >
                  {item.title}  
                  <Text style={styles.impact}>  ({item.impact}% impact)</Text>
                </Text>
              </TouchableOpacity>
            )}
          />
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              setSelectedCategory(null);
              setSelectedGoal(null);
            }}
          >
            <Text style={styles.backButtonText}>← Back to Categories</Text>
          </TouchableOpacity>
          {selectedGoal && (
            <Text style={styles.selectedText}>
              ✅ You selected: {selectedGoal.title} ({selectedGoal.impact}% impact)
                 
            </Text>
          )}
        </>
       

      )
      }
      
      <ThemedText title={true} style={styles.heading}>
        Add a New Goal
      </ThemedText>
      <Spacer />

    {selectedGoal && !title ?(
       <ThemedTextInput
        style={styles.input}
        placeholder="Goal Title"
        value={selectedGoal.title}
        onChangeText={setTitle}
          /> ):
        (
        <ThemedTextInput
        style={styles.input}
        placeholder="Goal Title"
        value={title}
        onChangeText={setTitle}
          /> )      
        }
        <Spacer/>
        <ThemedTextInput
        style={styles.input}
           
        placeholder="Goal Date"
        value={goal_date}
        onChangeText={setGoalDate}
          /> 
        <Spacer/>

{selectedGoal && !description ?(
        <ThemedTextInput
          style={styles.multiline}
          placeholder="Goal Description"
          value={selectedGoal.description}
          onChangeText={setDescription}
          multiline={true}
          /> )
          :(<ThemedTextInput
          style={styles.multiline}
          placeholder="Goal Description"
          value={description}
          onChangeText={setDescription}
          multiline={true}
          /> )}
        <Spacer/>

     {selectedGoal && !impact ?(
        <ThemedTextInput
        style={styles.input}
        placeholder="Goal Impact"
        value={selectedGoal.impact}
        onChangeText={setImpact}
          /> ):
      ( 
        <ThemedTextInput
        style={styles.input}
        placeholder="Goal Impact"
        value={impact}
        onChangeText={setImpact}
          /> )}

        <Spacer/>
          
        <ThemedTextInput
        style={styles.input}
        placeholder="Goal Status"
        value={status}
        onChangeText={setStatus}
          /> 
        <Spacer/>
            
        <ThemedButton onPress={handleSubmit} disaled={loading} >
          <Text style={{color: '#fff'}}>
            {loading? "Saving...": "Create Goal" }
          </Text>
          
        </ThemedButton> 

    </ThemedView>
    </TouchableWithoutFeedback > 
  )
}

export default Create

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontWeight: "bold",
    fontSize: 30,
    textAlign: "center",
  },
  input: {
    padding: 20,
    borderRadius: 6,
    alignSelf: 'stretch',
    marginHorizontal: 40,
  },
  multiline: {
    padding: 20,
    borderRadius: 6,
    minHeight: 100,
    alignSelf: 'stretch',
    marginHorizontal: 40,
  },
  header: { fontSize: 30, fontWeight: "bold", marginBottom: 16 },
  button: {
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 2,
    borderWidth: 2,
    borderColor: "#ccc"
  },
  buttonText: { fontSize: 16, color: "#333" },
  impact: { fontSize: 14, color: "#4caf50" },
  buttonSelected: { backgroundColor: "#4caf50", borderColor: "#4caf50" },
  buttonTextSelected: { color: "#fff", fontWeight: "bold" },
  backButton: { marginTop: 16 },
  backButtonText: { color: "#007bff", fontSize: 16 },
  selectedText: { marginTop: 20, fontSize: 16, fontStyle: "italic" },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },

  flatList: {
  height: 200,
  flexGrow: 0
}

}


);
