import { Feather } from "@expo/vector-icons";
import { type ComponentProps, type ReactNode, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

type AuthInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  keyboardType?: ComponentProps<typeof TextInput>["keyboardType"];
  secureTextEntry?: boolean;
  autoCapitalize?: ComponentProps<typeof TextInput>["autoCapitalize"];
  textContentType?: ComponentProps<typeof TextInput>["textContentType"];
  isError?: boolean;
  errorMessage?: string;
  rightIcon?: ReactNode;
};

const placeholderTextColor = "#94a3b8";

export default function AuthInput({
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  secureTextEntry = false,
  autoCapitalize = "none",
  textContentType,
  isError = false,
  errorMessage,
  rightIcon,
}: AuthInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  const borderClass = isError
    ? "border-input-border-error"
    : isFocused
    ? "border-input-border-focus"
    : "border-input-border";

  return (
    <View className="space-y-2">
      <View className={`flex-row items-center justify-between rounded-2xl border ${borderClass} bg-input-bg px-4 py-4`}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          keyboardType={keyboardType}
          secureTextEntry={isSecure}
          autoCapitalize={autoCapitalize}
          textContentType={textContentType}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 text-base font-medium text-text-title"
        />

        {secureTextEntry ? (
          <Pressable onPress={() => setIsSecure((current) => !current)} className="ml-3">
            <Feather name={isSecure ? "eye-off" : "eye"} size={20} color="#64748b" />
          </Pressable>
        ) : (
          rightIcon && <View className="ml-3">{rightIcon}</View>
        )}
      </View>

      {isError && errorMessage ? (
        <Text className="text-sm font-medium text-destructive">{errorMessage}</Text>
      ) : null}
    </View>
  );
}
