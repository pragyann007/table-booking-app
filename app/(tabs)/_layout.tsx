import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from "@expo/vector-icons"
import {Color} from "@/Colors"
const _layout = () => {
  return (
    

    <Tabs screenOptions={{
      headerShown:false,
      tabBarActiveTintColor:Color.PRIMARY,
      tabBarInactiveTintColor:Color.dark.text,
      tabBarStyle:{
        backgroundColor:Color.SECONDARY,
        paddingBlock:15,
        height:76,
        marginBottom:0
      },
      tabBarLabelStyle:{fontSize:12,fontWeight:"bold"}
      
    }} >
      
      

      <Tabs.Screen name='home' options={{title:"Home",tabBarIcon:({color})=>{
        return ( <Ionicons name='home' size={22} color={color} />  )
      }}} />

<Tabs.Screen name='history' options={{title:"History",tabBarIcon:({color})=>{
        return ( <Ionicons name='time' size={22} color={color} />  )
      }}} />

<Tabs.Screen name='profile' options={{title:"Profile",tabBarIcon:({color})=>{
        return ( <Ionicons name='person-sharp' size={22} color={color} />  )
      }}} />

    </Tabs>
  
  )
}

export default _layout