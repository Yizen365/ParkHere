import { useAuth } from '@/src/context/AuthContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Text, View } from 'react-native';

const index = () => {
  const {user, signOut, role} = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel"
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await signOut();
          router.replace("/(auth)/sign-in");
        }
      }
    ]);
  };

  return (
    <View className="flex-1 items-center justify-center">
      <Text>Driver index </Text>
      <Text className="text-gray-500 mt-2">Welcome, {user?.user_metadata?.full_name}</Text>
      <Text className="text-gray-500 mt-2">Role: {role}</Text>
      <Text className="text-gray-500 mt-2">Email: {user?.user_metadata?.email}</Text>
      <Text className="text-red-500 mt-4" onPress={handleSignOut}>Sign Out</Text>
    </View>
  )
}

export default index