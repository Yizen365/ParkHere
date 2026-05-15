import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { FlatList, Modal, Pressable, Text, TextInput, View } from "react-native";

export interface Country {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
}

const COUNTRIES: Country[] = [
  { code: "US", name: "United States", flag: "🇺🇸", dialCode: "+1" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", dialCode: "+44" },
  { code: "CA", name: "Canada", flag: "🇨🇦", dialCode: "+1" },
  { code: "AU", name: "Australia", flag: "🇦🇺", dialCode: "+61" },
  { code: "IN", name: "India", flag: "🇮🇳", dialCode: "+91" },
  { code: "PK", name: "Pakistan", flag: "🇵🇰", dialCode: "+92" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", dialCode: "+65" },
  { code: "MY", name: "Malaysia", flag: "🇲🇾", dialCode: "+60" },
  { code: "TH", name: "Thailand", flag: "🇹🇭", dialCode: "+66" },
  { code: "DE", name: "Germany", flag: "🇩🇪", dialCode: "+49" },
  { code: "FR", name: "France", flag: "🇫🇷", dialCode: "+33" },
  { code: "ES", name: "Spain", flag: "🇪🇸", dialCode: "+34" },
  { code: "IT", name: "Italy", flag: "🇮🇹", dialCode: "+39" },
  { code: "JP", name: "Japan", flag: "🇯🇵", dialCode: "+81" },
  { code: "CN", name: "China", flag: "🇨🇳", dialCode: "+86" },
  { code: "BR", name: "Brazil", flag: "🇧🇷", dialCode: "+55" },
  { code: "MX", name: "Mexico", flag: "🇲🇽", dialCode: "+52" },
  { code: "ZA", name: "South Africa", flag: "🇿🇦", dialCode: "+27" },
];

type PhoneCountryPickerProps = {
  selectedCountry?: Country;
  onCountrySelect: (country: Country) => void;
};

export default function PhoneCountryPicker({
  selectedCountry,
  onCountrySelect,
}: PhoneCountryPickerProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState("");

  const filteredCountries = COUNTRIES.filter(
    (country) =>
      country.name.toLowerCase().includes(searchText.toLowerCase()) ||
      country.code.toLowerCase().includes(searchText.toLowerCase()) ||
      country.dialCode.includes(searchText)
  );

  const current = selectedCountry || COUNTRIES[0];

  const handleSelect = (country: Country) => {
    onCountrySelect(country);
    setModalVisible(false);
    setSearchText("");
  };

  return (
    <View>
      <Pressable
        onPress={() => setModalVisible(true)}
        className="flex-row items-center gap-3 rounded-2xl border border-input-border bg-input-bg px-4 py-4"
      >
        <Text className="text-xl">{current.flag}</Text>
        <View className="flex-1">
          <Text className="text-xs text-text-subtitle">Country</Text>
          <Text className="text-sm font-medium text-text-title">{current.name}</Text>
        </View>
        <Text className="font-medium text-text-title">{current.dialCode}</Text>
        <Feather name="chevron-down" size={20} color="#64748b" />
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 bg-black/50">
          <View className="flex-1 rounded-t-3xl bg-background pt-4">
            {/* Header */}
            <View className="border-b border-surface-muted px-6 pb-4">
              <View className="mb-4 flex-row items-center justify-between">
                <Text className="text-xl font-bold text-text-title">Select Country</Text>
                <Pressable onPress={() => setModalVisible(false)}>
                  <Feather name="x" size={24} color="#334155" />
                </Pressable>
              </View>

              {/* Search */}
              <View className="flex-row items-center rounded-full border border-input-border bg-input-bg px-4">
                <Feather name="search" size={18} color="#94a3b8" />
                <TextInput
                  value={searchText}
                  onChangeText={setSearchText}
                  placeholder="Search countries..."
                  placeholderTextColor="#94a3b8"
                  className="flex-1 py-3 pl-3 text-base text-text-title"
                />
              </View>
            </View>

            {/* List */}
            <FlatList
              data={filteredCountries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handleSelect(item)}
                  className="flex-row items-center gap-3 border-b border-surface-muted px-6 py-4"
                >
                  <Text className="text-2xl">{item.flag}</Text>
                  <View className="flex-1">
                    <Text className="font-medium text-text-title">{item.name}</Text>
                    <Text className="text-xs text-text-subtitle">{item.code}</Text>
                  </View>
                  <Text className="font-medium text-button-primary">{item.dialCode}</Text>
                </Pressable>
              )}
              ListEmptyComponent={
                <View className="flex-1 items-center justify-center py-8">
                  <Text className="text-text-subtitle">No countries found</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
