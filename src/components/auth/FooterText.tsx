import { Pressable, Text, View } from "react-native";

type FooterTextProps = {
  description: string;
  linkText: string;
  onLinkPress: () => void;
};

export default function FooterText({ description, linkText, onLinkPress }: FooterTextProps) {
  return (
    <View className="flex-row justify-center gap-1 px-2">
      <Text className="text-sm text-text-subtitle">{description}</Text>
      <Pressable onPress={onLinkPress} className="px-1">
        <Text className="text-sm font-semibold text-button-primary">{linkText}</Text>
      </Pressable>
    </View>
  );
}
