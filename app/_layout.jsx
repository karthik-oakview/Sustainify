import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import {  Stack } from 'expo-router'
import { FlatListComponent } from 'react-native'
import { Colors } from '../constants/Colors'
import { StatusBar } from 'react-native-web'
import { UserProvider } from '../contexts/UserContext'
import { GoalsProvider } from '../contexts/GoalsContext'
import { TipsProvider } from '../contexts/TipsContext'

// Root layout 
const Rootlayout = () => {
  
    const colorScheme = useColorScheme()
    const theme= Colors[colorScheme] ?? Colors.light

    //console.log(colorScheme)

    return (
      <UserProvider>
     <TipsProvider> 
      <GoalsProvider>
      <StatusBar value="auto"/> 
      <Stack screenOptions={{
        headerStyle:{ backgroundColor:  theme.navBackground },
        headerTintColor: theme.title,
         }}>
        <Stack.Screen name="(auth)" options={{headerShown: false}}/>        
         <Stack.Screen name="(dashboard)" options={{headerShown: false}}/>  
         <Stack.Screen name="index" options={{title: 'Home'}}/>    
      </Stack>
      </GoalsProvider>
      </TipsProvider>
      </UserProvider>
 
  )
}

export default Rootlayout

const styles = StyleSheet.create({})