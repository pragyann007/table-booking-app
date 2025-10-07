import { View, Text, Image, TouchableOpacity, ScrollView, TextInput } from 'react-native'
import React from 'react'
import { SafeAreaView } from "react-native-safe-area-context"
import { Link, useRouter } from 'expo-router'
import { Formik } from 'formik';
import { signUpschema } from '../../utils/signupValidations';

const img = require("../../assets/images/dinetimelogo.png");
const frame = require("../../assets/images/Frame.png");

const SignUp = () => {
  const router = useRouter();

  const handleSignup = async (values) => {
    // values contains { name, email, password }
    console.log("Signup values:", values);
    // 👉 here you can call your backend API
  };

  return (
    <SafeAreaView className='bg-[#2b2b2b]'>
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className='m-2 flex justify-center items-center'>
          <Image style={{ width: 200, height: 200 }} source={img} />

          <Text className="text-2xl text-white font-bold mt-[0px]  " >Sign Up </Text>

          <View className='w-5/6'>
            <Formik
              validationSchema={signUpschema}
              initialValues={{ name: "", email: "", password: "" }}
              onSubmit={handleSignup}
            >
              {({ handleSubmit, handleBlur, handleChange, values, errors, touched }) => (
                <View className="w-full">
                  {/* Name */}
                  <Text className="text-[#f49b33] mt-4 mb-2">Name</Text>
                  <TextInput
                    className="border text-white border-white h-10 px-2 rounded-lg"
                    onChangeText={handleChange("name")}
                    onBlur={handleBlur("name")}
                    value={values.name}
                  />
                  {touched.name && errors.name && (
                    <Text className="text-red-500 text-xs mb-2">{errors.name}</Text>
                  )}

                  {/* Email */}
                  <Text className="text-[#f49b33] mt-4 mb-2">Email</Text>
                  <TextInput
                    className="border text-white border-white h-10 px-2 rounded-lg"
                    keyboardType='email-address'
                    onChangeText={handleChange("email")}
                    onBlur={handleBlur("email")}
                    value={values.email}
                  />
                  {touched.email && errors.email && (
                    <Text className="text-red-500 text-xs mb-2">{errors.email}</Text>
                  )}

                  {/* Password */}
                  <Text className="text-[#f49b33] mt-4 mb-2">Password</Text>
                  <TextInput
                    className="border text-white border-white h-10 px-2 rounded-lg"
                    secureTextEntry
                    onChangeText={handleChange("password")}
                    onBlur={handleBlur("password")}
                    value={values.password}
                  />
                  {touched.password && errors.password && (
                    <Text className="text-red-500 text-xs mb-2">{errors.password}</Text>
                  )}

                  {/* Submit button */}
                  <TouchableOpacity
                    onPress={handleSubmit} // ✅ triggers validation then handleSignup
                    className='p-2 my-2 mt-8 bg-[#f49b33] rounded-lg text-black'
                  >
                    <Text className='text-lg text-center font-semibold'>Sign Up</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>

          {/* Already a user */}
          <View>
            <Text className='text-center text-base font-semibold my-4 text-white'>
              <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" /> or{" "}
              <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" />
            </Text>

            <TouchableOpacity onPress={() => router.push("/signin")} className='flex flex-row justify-center items-center'>
              <Text className='text-white font-semibold'>Already a User ? </Text>
              <Text className='text-base font-semibold underline text-[#f49b33]'>Signin</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className='flex-1 mt-[90]'>
          <Image className='w-full h-full' resizeMode='contain' source={frame} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignUp;
