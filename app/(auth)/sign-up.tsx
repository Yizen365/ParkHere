import AuthButton from "@/src/components/auth/AuthButton";
import AuthHeader from "@/src/components/auth/AuthHeader";
import AuthInput from "@/src/components/auth/AuthInput";
import ErrorText from "@/src/components/auth/ErrorText";
import FooterText from "@/src/components/auth/FooterText";
import ScreenWrapper from "@/src/components/auth/ScreenWrapper";
import { AuthService } from "@/src/services/AuthService";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, View } from "react-native";


const emailPattern = /\S+@\S+\.\S+/;

export default function SignUp() {
    const router = useRouter();

    const [name, setName] = useState("");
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

    // const phoneIsValid = useMemo(() => {
    //     const phoneRegex = /^\d{10}$/;
    //     return phoneRegex.test(phone.trim());
    // }, [phone]);
    const nameIsValid = useMemo(() => {
        return name.trim().length > 0;
    }, [name]);
    const emailIsValid = useMemo(() => emailPattern.test(email), [email]);
    const buttonDisabled = loading || !nameIsValid || !emailIsValid;

    const handleSignUp = async () => {
        if (buttonDisabled) return;

        setLoading(true);
        setError("");

        // const inputPhone = phone.trim();
        const inputName = name.trim();
        const inputEmail = email.trim();
        const inputPassword = password.trim();

        if (!inputEmail) {
            setError("Please enter a valid email.");
            setLoading(false);
            return;
        }

        if (!inputName) {
            setError("Please enter your name.");
            setLoading(false);
            return;
        }

        if (!inputPassword) {
            setError("Please enter a valid password.");
            setLoading(false);
            return;
        }

        const result = await AuthService.signUpWithEmail(inputEmail, inputPassword, inputName);

        if (!result.success) {
            const errorMessage = result.error?.message || "Failed to send OTP. Please try again.";
            setError(errorMessage);
            Alert.alert("Sign up Failed", errorMessage);
            setLoading(false);
            return;
        }

        router.push("/(auth)/sign-in");

        setLoading(false);
    }

    return (
        <ScreenWrapper>
            <AuthHeader
                title="Create account"
                subtitle="Sign up with email and password"
                onBack={router.back}
            />

            <View className="flex-1 justify-between">
                <View className="gap-4 mb-4">
                {   error && <ErrorText message={error} />}
                    <AuthInput
                        value={name}
                        onChangeText={setName}
                        placeholder="Full name"
                        autoCapitalize="words"
                        textContentType="name"
                        isError={!!error}
                        rightIcon={
                        nameIsValid && !error ? (
                            <Feather name="check-circle" size={20} color="#16a34a" />
                        ) : null
                        }
                    />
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
                            phoneIsValid && !error ? (
                                <Feather name="check-circle" size={20} color="#16a34a" />
                            ) : null
                            }
                        />
                    </> */}
                </View>

                <View className="gap-5 pt-4">
                    <AuthButton
                        title="Create account"
                        onPress={handleSignUp}
                        disabled={buttonDisabled}
                        loading={loading}
                    />

                    <FooterText
                        description="Already have an account?"
                        linkText="Sign in"
                        onLinkPress={() => router.push("/(auth)/sign-in")}
                    />
                </View>
            </View>
        </ScreenWrapper>
    );
}