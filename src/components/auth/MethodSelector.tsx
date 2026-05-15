import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type MethodSelectorProps = {
  selectedMethod: "email" | "phone";
  onMethodChange: (method: "email" | "phone") => void;
};

export default function MethodSelector({
  selectedMethod,
  onMethodChange,
}: MethodSelectorProps) {
  const MethodButton = ({
    method,
    icon,
    label,
  }: {
    method: "email" | "phone";
    icon: string;
    label: string;
  }) => {
    const isSelected = selectedMethod === method;

    return (
      <Pressable
        onPress={() => onMethodChange(method)}
        className={`flex-1 flex-row items-center justify-center gap-2 rounded-xl border-2 py-3 ${
          isSelected
            ? "border-button-primary bg-button-primary/10"
            : "border-surface-muted bg-surface-muted/30"
        }`}
      >
        <Feather
          name={icon as any}
          size={20}
          color={isSelected ? "#2563eb" : "#64748b"}
        />
        <Text
          className={`font-semibold ${isSelected ? "text-button-primary" : "text-text-subtitle"}`}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View className="gap-2">
      <Text className="text-xs font-semibold uppercase text-text-subtitle">
        Choose verification method
      </Text>
      <View className="flex-row gap-3">
        <MethodButton method="email" icon="mail" label="Email" />
        <MethodButton method="phone" icon="phone" label="Phone" />
      </View>
    </View>
  );
}
