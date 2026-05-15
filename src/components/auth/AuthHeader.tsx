import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type AuthHeaderProps = {
  title: string;
  subtitle: string;
  onBack: () => void;
};

export default function AuthHeader({ title, subtitle, onBack }: AuthHeaderProps) {
  return (
    <View className="mb-10">
      <Pressable
        onPress={onBack}
        className="mb-8 h-11 w-11 items-center justify-center rounded-full bg-surface-muted"
        android_ripple={{ color: "rgba(37, 99, 235, 0.12)", borderless: true }}
      >
        <Feather name="chevron-left" size={24} color="#334155" />
      </Pressable>

      <Text className="text-3xl font-extrabold text-text-title">{title}</Text>
      <Text className="mt-3 text-base leading-6 text-text-subtitle">{subtitle}</Text>
    </View>
  );
}
