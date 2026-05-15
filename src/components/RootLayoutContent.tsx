import { Stack } from 'expo-router';
import React from 'react';
import useProtectedRoute from '../hooks/useProtectedRoute';

const RootLayoutContent = () => {
  useProtectedRoute();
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