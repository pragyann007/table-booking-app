import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from "react-native-safe-area-context"
import { Link, useRouter } from 'expo-router'

const img = require("../assets/images/dinetimelogo.png");
const frame = require("../assets/images/Frame.png")
const index = () => {

  const router = useRouter()
  return (
    <SafeAreaView className='bg-[#2b2b2b]  ' >
      <ScrollView contentContainerStyle={{ height: "100%" }} >
        <View className='m-2 flex justify-center items-center' >
          <Image style={{ width: 300, height: 300 }} source={img} />

          <View className='w-3/4 ' >

            <TouchableOpacity onPress={() => router.push("/(auth)/signup")} className='p-2 my-2 bg-[#f49b33] rounded-lg text-black' >
              <Text className='text-lg text-center font-semibold' >

                Sign Up

              </Text>
            </TouchableOpacity>

            <TouchableOpacity className='p-2 my-2 bg-[#2b2b2b] border  border-[#f49b33] max-w-fit  rounded-lg text-black' >
              <Text className='text-lg text-center text-[#f49b33] font-semibold' >

                Guest User

              </Text>
            </TouchableOpacity>


          </View>

          <View>
            <Text className='text-c enter text-base font-semibold my-4 text-white'>
            <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" /> or{" "}
              <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" />
              
            </Text>

            <TouchableOpacity onPress={()=>router.push("/signin")} className='flex flex-row justify-center items-center' >
              <Text className='text-white font-semibold'>Already a User ?</Text>
              <Text className='text-base font-semibold underline text-[#f49b33]'>Signin</Text>
            </TouchableOpacity>
          </View>

        </View>

        <View className='flex-1 mt-[90] ' >
          <Image className='w-full h-full' resizeMode='contain' source={frame} />

        </View>






        
      </ScrollView>
    </SafeAreaView>
  )
}

export default index