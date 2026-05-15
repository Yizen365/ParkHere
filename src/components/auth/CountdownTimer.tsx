import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

type CountdownTimerProps = {
  initialSeconds?: number;
  onResend: () => void;
  disabled?: boolean;
};

export default function CountdownTimer({
  initialSeconds = 60,
  onResend,
  disabled = false,
}: CountdownTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  const handleResend = () => {
    setSeconds(initialSeconds);
    setIsActive(true);
    onResend();
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const displaySecs = secs % 60;
    return `${mins}:${displaySecs.toString().padStart(2, "0")}`;
  };

  return (
    <View className="items-center gap-2">
      {isActive ? (
        <View className="flex-row items-center gap-1">
          <Text className="text-sm text-text-subtitle">Resend OTP in</Text>
          <Text className="text-sm font-semibold text-button-primary">{formatTime(seconds)}</Text>
        </View>
      ) : (
        <Pressable
          onPress={handleResend}
          disabled={disabled}
          className={`${disabled ? "opacity-50" : "opacity-100"}`}
        >
          <Text className="text-sm font-semibold text-button-primary">Resend OTP</Text>
        </Pressable>
      )}
    </View>
  );
}
