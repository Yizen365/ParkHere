import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

type AuthButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

export default function AuthButton({ title, onPress, disabled = false, loading = false }: AuthButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      className={`rounded-2xl py-4 items-center justify-center bg-button-primary ${disabled || loading ? "opacity-50" : "opacity-100"}`}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#ffffff" />
      ) : (
        <Text className="text-base font-semibold text-button-primary-foreground">{title}</Text>
      )}
    </TouchableOpacity>
  );
}
