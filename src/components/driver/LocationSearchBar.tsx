import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Keyboard,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

// ─── Types ────────────────────────────────────────────────────────────────────

interface PlacePrediction {
  place_id: string;
  description: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
}

interface SearchRegion {
  id: string;
  name: string;
  center_latitude: number;
  center_longitude: number;
}

interface LocationSearchBarProps {
  googleApiKey: string;
  onRegionSelect: (region: SearchRegion) => void;
  onClose?: () => void;
  placeholder?: string;
}

// ─── Google Places helpers ────────────────────────────────────────────────────

const AUTOCOMPLETE_URL = 'https://maps.googleapis.com/maps/api/place/autocomplete/json';
const DETAILS_URL      = 'https://maps.googleapis.com/maps/api/place/details/json';

async function fetchPredictions(
  input: string,
  apiKey: string,
): Promise<PlacePrediction[]> {
  if (input.trim().length < 2) return [];
  const params = new URLSearchParams({
    input,
    key: apiKey,
    types: 'geocode|establishment',
  });
  const res  = await fetch(`${AUTOCOMPLETE_URL}?${params}`);
  const json = await res.json();
  return json.status === 'OK' ? json.predictions : [];
}

async function fetchPlaceDetails(
  placeId: string,
  apiKey: string,
): Promise<{ lat: number; lng: number; name: string } | null> {
  const params = new URLSearchParams({
    place_id: placeId,
    fields: 'geometry,name',
    key: apiKey,
  });
  const res  = await fetch(`${DETAILS_URL}?${params}`);
  const json = await res.json();
  if (json.status !== 'OK') return null;
  const { lat, lng } = json.result.geometry.location;
  return { lat, lng, name: json.result.name };
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function LocationSearchBar({
  googleApiKey,
  onRegionSelect,
  onClose,
  placeholder = 'Search for a parking location…',
}: LocationSearchBarProps) {
  const [query,       setQuery]       = useState('');
  const [predictions, setPredictions] = useState<PlacePrediction[]>([]);
  const [loading,     setLoading]     = useState(false);
  const [focused,     setFocused]     = useState(false);
  const inputRef = useRef<TextInput>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Search with debounce ───────────────────────────────────────────────────
  const handleChangeText = useCallback(
    (text: string) => {
      setQuery(text);
      if (debounceTimer.current) clearTimeout(debounceTimer.current);

      if (!text.trim()) {
        setPredictions([]);
        return;
      }

      debounceTimer.current = setTimeout(async () => {
        setLoading(true);
        try {
          const results = await fetchPredictions(text, googleApiKey);
          setPredictions(results);
        } catch (e) {
          console.error('Autocomplete error:', e);
        } finally {
          setLoading(false);
        }
      }, 350);
    },
    [googleApiKey],
  );

  // ── User picks a prediction ────────────────────────────────────────────────
  const handleSelect = useCallback(
    async (prediction: PlacePrediction) => {
      Keyboard.dismiss();
      setQuery(prediction.structured_formatting.main_text);
      setPredictions([]);
      setLoading(true);
      try {
        const details = await fetchPlaceDetails(prediction.place_id, googleApiKey);
        if (details) {
          const region: SearchRegion = {
            id:               prediction.place_id,
            name:             details.name,
            center_latitude:  details.lat,
            center_longitude: details.lng,
          };
          onRegionSelect(region);
        }
      } catch (e) {
        console.error('Place details error:', e);
      } finally {
        setLoading(false);
      }
    },
    [googleApiKey, onRegionSelect],
  );

  // ── Clear ──────────────────────────────────────────────────────────────────
  const handleClear = () => {
    setQuery('');
    setPredictions([]);
    inputRef.current?.focus();
  };

  const showDropdown = focused && (predictions.length > 0 || loading);

  return (
    <View className="absolute top-12 left-4 right-4 z-50">
      {/* Search input row */}
      <View
        className={`
          flex-row items-center bg-white rounded-2xl px-3 py-2
          shadow-lg shadow-black/20
          ${focused ? 'border border-blue-500' : 'border border-transparent'}
        `}
        style={{
          elevation: 8, // Android shadow
        }}
      >
        {/* Search icon */}
        <Ionicons
          name="search"
          size={20}
          color={focused ? '#3B82F6' : '#9CA3AF'}
          className="mr-2"
        />

        {/* Text input */}
        <TextInput
          ref={inputRef}
          className="flex-1 text-gray-800 text-base py-1"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={query}
          onChangeText={handleChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            // Delay so taps on list items register first
            setTimeout(() => setFocused(false), 150);
          }}
          returnKeyType="search"
          clearButtonMode="never" // We handle our own clear button
          autoCorrect={false}
          autoCapitalize="none"
        />

        {/* Right actions */}
        {loading ? (
          <ActivityIndicator size="small" color="#3B82F6" className="ml-2" />
        ) : query.length > 0 ? (
          <TouchableOpacity onPress={handleClear} className="ml-1 p-1">
            <Ionicons name="close-circle" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        ) : null}

        {/* Optional close / collapse button */}
        {onClose && (
          <TouchableOpacity onPress={onClose} className="ml-2 p-1">
            <Ionicons name="chevron-down" size={20} color="#6B7280" />
          </TouchableOpacity>
        )}
      </View>

      {/* Dropdown */}
      {showDropdown && (
        <View
          className="bg-white mt-1 rounded-2xl overflow-hidden shadow-lg shadow-black/20"
          style={{ elevation: 8 }}
        >
          <FlatList
            data={predictions}
            keyExtractor={(item) => item.place_id}
            keyboardShouldPersistTaps="handled"
            scrollEnabled={predictions.length > 4}
            style={{ maxHeight: 260 }}
            ListEmptyComponent={
              loading ? null : (
                <View className="px-4 py-5 items-center">
                  <Text className="text-gray-400 text-sm">No results found</Text>
                </View>
              )
            }
            ItemSeparatorComponent={() => (
              <View className="h-px bg-gray-100 mx-4" />
            )}
            renderItem={({ item }) => (
              <TouchableOpacity
                className="flex-row items-center px-4 py-3 active:bg-blue-50"
                onPress={() => handleSelect(item)}
              >
                {/* Pin icon */}
                <View className="w-8 h-8 rounded-full bg-blue-50 items-center justify-center mr-3">
                  <Ionicons name="location-outline" size={16} color="#3B82F6" />
                </View>

                {/* Text */}
                <View className="flex-1">
                  <Text
                    className="text-gray-800 text-sm font-medium"
                    numberOfLines={1}
                  >
                    {item.structured_formatting.main_text}
                  </Text>
                  {item.structured_formatting.secondary_text ? (
                    <Text
                      className="text-gray-400 text-xs mt-0.5"
                      numberOfLines={1}
                    >
                      {item.structured_formatting.secondary_text}
                    </Text>
                  ) : null}
                </View>

                <Ionicons name="chevron-forward" size={14} color="#D1D5DB" />
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
}