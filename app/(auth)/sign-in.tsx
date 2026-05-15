import AuthButton from "@/src/components/auth/AuthButton";
import AuthHeader from "@/src/components/auth/AuthHeader";
import AuthInput from "@/src/components/auth/AuthInput";
import ErrorText from "@/src/components/auth/ErrorText";
import FooterText from "@/src/components/auth/FooterText";
import ScreenWrapper from "@/src/components/auth/ScreenWrapper";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, View } from "react-native";
import { AuthService } from "../../src/services/AuthService";

const emailPattern = /\S+@\S+\.\S+/;

export default function SignIn() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    // const [phone, setPhone] = useState("");
    // const [selectedCountry, setSelectedCountry] = useState<Country>({
    //     code: "US",
    //     name: "United States",
    //     flag: "🇺🇸",
    //     dialCode: "+1",
    // });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const emailIsValid = useMemo(() => emailPattern.test(email), [email]);

    const buttonDisabled = loading || !email.trim() || !password.trim() || !emailIsValid;

    const handleSignIn = async () => {
        if (buttonDisabled) return;

        setLoading(true);
        setError("");

        const inputEmail = email.trim();
        const inputPassword = password.trim();
        if (!inputEmail || !inputPassword) {
            setError("Please enter both email and password.");
            setLoading(false);
            return;
        }

        const result = await AuthService.signInWithEmail(inputEmail, inputPassword);

        if (!result.success) {
            const errorMessage = result.error?.message || "Failed to sign in. Please try again.";
            setError(errorMessage);
            Alert.alert("Sign in Failed", errorMessage);
            setLoading(false);
            return;
        }

        setLoading(false);
    }

    return (
        <ScreenWrapper>
            <AuthHeader
                title="Sign in"
                subtitle="Enter your email and password to get started"
                onBack={router.back}
            />
            <View className="flex-1 justify-between">
                <View className="gap-5">
                    {error && <ErrorText message={error} />}
                    {/* <>
                        <PhoneCountryPicker
                            selectedCountry={selectedCountry}
                            onCountrySelect={setSelectedCountry}
                        />

                        <AuthInput
                            value={phone}
                            onChangeText={setPhone}
                            placeholder="Phone number"
                            keyboardType="phone-pad"
                            textContentType="telephoneNumber"
                            isError={!!error}
                            rightIcon={
                            phone.length >= 10 && !error ? (
                                <Feather name="check-circle" size={20} color="#16a34a" />
                            ) : null
                            }
                        />
                    </> */}
                    <AuthInput
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Email address"
                        keyboardType="email-address"
                        textContentType="emailAddress"
                        isError={!!error}
                        rightIcon={
                            emailIsValid && !error ? (
                            <Feather name="check-circle" size={20} color="#16a34a" />
                            ) : null
                        }
                    />
                    <AuthInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Password"
                        secureTextEntry
                        textContentType="password"
                        isError={!!error}
                        rightIcon={
                            password.length >= 6 && !error ? (
                            <Feather name="check-circle" size={20} color="#16a34a" />
                            ) : null
                        }
                    />
                </View>

                <View className="gap-5 pt-4">
                    <AuthButton
                        title="Sign in"
                        onPress={handleSignIn}
                        disabled={buttonDisabled}
                        loading={loading}
                    />
                    <FooterText
                        description="Don't have an account?"
                        linkText="Sign up"
                        onLinkPress={() => router.push("/(auth)/sign-up")}
                    />
                </View>
            </View>
        </ScreenWrapper>
    );
}