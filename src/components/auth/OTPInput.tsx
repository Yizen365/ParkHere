import { useEffect, useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";

type OTPInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  length?: number;
  isError?: boolean;
  errorMessage?: string;
};

export default function OTPInput({
  value,
  onChangeText,
  length = 6,
  isError = false,
  errorMessage,
}: OTPInputProps) {
  const inputRef = useRef<TextInput>(null);
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));

  useEffect(() => {
    const otpArray = value.split("").slice(0, length);
    setOtp([...otpArray, ...Array(length - otpArray.length).fill("")]);
  }, [value, length]);

  const handleChange = (text: string, index: number) => {
    if (text.length > 1) {
      // Handle paste
      const pastedOtp = text.slice(0, length).split("");
      const newOtp = [...otp];
      for (let i = 0; i < pastedOtp.length && i + index < length; i++) {
        if (/^\d$/.test(pastedOtp[i])) {
          newOtp[i + index] = pastedOtp[i];
        }
      }
      const result = newOtp.join("");
      onChangeText(result);
      return;
    }

    if (!/^\d*$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    const result = newOtp.join("");
    onChangeText(result);
  };

  const borderClass = isError ? "border-input-border-error" : "border-input-border";

  return (
    <View className="space-y-2">
      <View className="flex-row justify-between gap-2">
        {Array.from({ length }).map((_, index) => (
          <TextInput
            key={index}
            ref={index === 0 ? inputRef : undefined}
            value={otp[index]}
            onChangeText={(text) => handleChange(text, index)}
            keyboardType="number-pad"
            maxLength={length}
            textContentType="oneTimeCode"
            className={`h-14 w-14 rounded-xl border-2 ${borderClass} bg-input-bg text-center text-2xl font-bold text-text-title`}
          />
        ))}
      </View>

      {isError && errorMessage ? (
        <Text className="text-sm font-medium text-center text-destructive">{errorMessage}</Text>
      ) : null}
    </View>
  );
}
