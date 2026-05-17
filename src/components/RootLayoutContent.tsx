import { Stack } from 'expo-router';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import useProtectedRoute from '../hooks/useProtectedRoute';

const RootLayoutContent = () => {
  useProtectedRoute();

  // 2. Grab the loading state from your context
  const { user, profile, loading } = useAuth();

  // Show spinner if context is loading OR if user is found but profile database call is pending
  if (loading || (user && !profile)) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(driver)" options={{ headerShown: false }} />
      <Stack.Screen name="(moderator)" options={{ headerShown: false }} />
      <Stack.Screen name="(admin)" options={{ headerShown: false }} />
    </Stack>
  )
}

export default RootLayoutContent