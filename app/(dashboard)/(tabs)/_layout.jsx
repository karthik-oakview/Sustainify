import { View, Text, useColorScheme } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Colors } from '../../../constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import UserOnly from '../../../components/auth/UserOnly'
import { MaterialTopTabs } from '../../../components/MaterialTopTabs'
import { hide } from 'expo-router/build/utils/splash'

const DashboardLayout = () => {
  const colorScheme = useColorScheme()
  const showTab1 = false
  const theme = Colors[colorScheme] ?? Colors.light
  return (
   <UserOnly>  
    <MaterialTopTabs
            screenOptions={{headerShown: false, tabBarStyle:{
            backgroundColor:theme.navBackground,
            paddingTop: 10, 
            height: 90 },
            tabBarActiveTintColor: theme.iconColorFocused,
            tabBarInactiveTintColor:theme.iconColor
    
    }}>
    <MaterialTopTabs.Screen name="profile" options={{title: 'Profile', tabBarIcon:({focused}) =>(
         <Ionicons 
           size={24}
           name={focused? 'person' : 'person-outline'}
           colosr={focused? theme.iconColorFocused: theme.iconColor}
         />
    )}}     />
    <MaterialTopTabs.Screen name="dashboard" options={{title: 'Dashboard', tabBarIcon:({focused}) =>(
         <Ionicons 
           size={24}
           name={focused? 'book' : 'book-outline'}
           colosr={focused? theme.iconColorFocused: theme.iconColor}
         />
    )}}     />
    <MaterialTopTabs.Screen name="create" options={{title: 'Add a Goal', tabBarIcon:({focused}) =>(
         <Ionicons 
           size={24}
           name={focused? 'create' : 'create-outline'}
           colosr={focused? theme.iconColorFocused: theme.iconColor}
         />
        
    )}}     />
     
      </MaterialTopTabs>
  </UserOnly>
  )
     
}

export default DashboardLayout