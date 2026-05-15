import AuthButton from "@/src/components/auth/AuthButton";
import AuthHeader from "@/src/components/auth/AuthHeader";
import CountdownTimer from "@/src/components/auth/CountdownTimer";
import ErrorText from "@/src/components/auth/ErrorText";
import OTPInput from "@/src/components/auth/OTPInput";
import ScreenWrapper from "@/src/components/auth/ScreenWrapper";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { AuthService } from "../../src/services/AuthService";


export default function VerifyOtp() {
    const router = useRouter();
    const {phone} = useLocalSearchParams();

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleVerifyOtp = async () => {
        if (otp.trim().length !== 6) {
            setError("Please enter a valid 6-digit OTP.");
            return;
        }
        
        setLoading(true);
        setError("");

        const result = await AuthService.verifyOtp(phone as string, otp.trim());

        if (!result.success) {
            const errorMessage = result.error?.message || "Failed to verify OTP. Please try again.";
            setError(errorMessage);
            Alert.alert("Verification Failed", errorMessage);
            setLoading(false);
            return;
        }

        router.replace("/");
        setLoading(false);
    };

    const handleResendOtp = async () => {
        setLoading(true);
        setError("");

        const result = await AuthService.signInWithOtp(phone as string);

        if (!result.success) {
            const errorMessage = result.error?.message || "Failed to resend OTP. Please try again.";
            setError(errorMessage);
            Alert.alert("Resend OTP Failed", errorMessage);
            setLoading(false);
            return;
        }

        setLoading(false);
    };

    const buttonDisabled = loading || otp.trim().length !== 6;

    return (
        <ScreenWrapper>
            <AuthHeader
                title="Verify code"
                subtitle={`Enter the 6-digit code sent to ${phone}`}
                onBack={router.back}
            />

            <View className="flex-1 justify-between">
                <View className="space-y-6">
                {error && <ErrorText message={error} />}

                {/* OTP Input */}
                <OTPInput
                    value={otp}
                    onChangeText={setOtp}
                    length={6}
                    isError={!!error}
                    errorMessage={error ? "" : undefined}
                />

                {/* Contact Info */}
                <View className="rounded-xl bg-surface-muted p-4">
                    <Text className="text-xs font-semibold uppercase text-text-subtitle mb-1">
                        Verification sent to
                    </Text>
                    <Text className="text-sm font-medium text-text-title">{phone}</Text>
                </View>

                {/* Resend Timer */}
                <CountdownTimer
                    initialSeconds={60}
                    onResend={handleResendOtp}
                    disabled={loading}
                />
            </View>

            <View className="space-y-5 pt-4">
                <AuthButton
                    title="Verify code"
                    onPress={handleVerifyOtp}
                    disabled={buttonDisabled}
                    loading={loading}
                />
            </View>
        </View>
    </ScreenWrapper>
    );
}