import { Text } from "react-native";

type ErrorTextProps = {
  message: string;
};

export default function ErrorText({ message }: ErrorTextProps) {
  return <Text className="text-sm text-destructive">{message}</Text>;
}
