import { floors } from '@/data/floors';
import { regions } from '@/data/regions';
import { sections } from '@/data/sections';
import { slots } from '@/data/slots';
import LocationSearchBar from '@/src/components/driver/LocationSearchBar';
import SlotsData from '@/src/components/driver/SlotsData';
import { Ionicons } from '@expo/vector-icons';
import * as Location from "expo-location";
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API

export default function Index() {
  const [selectedRegion, setSelectedRegion] = React.useState<any>({});
  const [searchVisible, setSearchVisible] = React.useState(false);
  const [cardVisible, setCardVisible] = React.useState(false);
  const [userRegion, setUserRegion] = React.useState<any>(null);
  const [errorMsg, setErrorMsg] = React.useState(null);
  const mapRef = React.useRef<MapView>(null);

  React.useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permission to access location was denied" as any);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setUserRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    })();
  }, []);

  if (errorMsg) {
    return <View><Text>Location permission denied</Text></View>;
  }

  if (!userRegion) {
    return <View><ActivityIndicator /></View>;
  }

  const handleMarkerPress = (region) => {
    setSelectedRegion(region);
    setCardVisible(true);
  };

  const handleRegionSelect = (region: any) => {
    setSelectedRegion(region);
    setSearchVisible(false);

    // Animate the map to the searched location
    mapRef.current?.animateToRegion({
      latitude: region.center_latitude,
      longitude: region.center_longitude,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    }, 800);
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        initialRegion={userRegion}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
      >
        <Marker coordinate={userRegion}>
          <View className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow shadow-blue-400" />
        </Marker>
        {regions.map(region => (
          <Marker
            key={region.id}
            coordinate={{
              latitude: region.center_latitude,
              longitude: region.center_longitude,
            }}
            title={region.name}
            onPress={() => handleMarkerPress(region)}
          />
        ))}

        {/* Show a marker for the searched location if it isn't in regions[] */}
        {selectedRegion?.id &&
          !regions.find(r => r.id === selectedRegion.id) && (
            <Marker
              coordinate={{
                latitude: selectedRegion.center_latitude,
                longitude: selectedRegion.center_longitude,
              }}
              title={selectedRegion.name}
              pinColor="#3B82F6"
              onPress={() => handleMarkerPress(selectedRegion)}
            />
          )}
      </MapView>

      {/* Search toggle button (shown when bar is hidden) */}
      {!searchVisible && (
        <TouchableOpacity
          className="absolute top-12 right-4 z-50 bg-white rounded-full p-3 shadow-lg"
          style={{ elevation: 8 }}
          onPress={() => setSearchVisible(true)}
        >
          <Ionicons name="search" size={22} color="#374151" />
        </TouchableOpacity>
      )}

      {/* Search bar (shown on demand) */}
      {searchVisible && (
        <LocationSearchBar
          googleApiKey={GOOGLE_API_KEY}
          onRegionSelect={handleRegionSelect}
          onClose={() => setSearchVisible(false)}
        />
      )}

      {cardVisible && selectedRegion?.id && (
        <SlotsData
          region={selectedRegion}
          sections={sections}
          floors={floors}
          slots={slots}
          onClose={() => setCardVisible(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
});


// const {user, signOut, role} = useAuth();
// const router = useRouter();

// const handleSignOut = async () => {
//   Alert.alert("Sign Out", "Are you sure you want to sign out?", [
//     {
//       text: "Cancel",
//       style: "cancel"
//     },
//     {
//       text: "Sign Out",
//       style: "destructive",
//       onPress: async () => {
//         await signOut();
//         router.replace("/(auth)/sign-in");
//       }
//     }
//   ]);
// };
/*
  <Text>Driver index </Text>
  <Text className="text-gray-500 mt-2">Welcome, {user?.user_metadata?.full_name}</Text>
  <Text className="text-gray-500 mt-2">Role: {role}</Text>
  <Text className="text-gray-500 mt-2">Email: {user?.user_metadata?.email}</Text>
  <Text className="text-red-500 mt-4" onPress={handleSignOut}>Sign Out</Text>
*/