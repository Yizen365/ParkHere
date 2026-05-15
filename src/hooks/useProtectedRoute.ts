import { useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function useProtectedRoute() {
    const {user, profile, loading} = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (loading) {
            return;
        }
            
        const inAuthGroup = segments[0] === "(auth)";
        const currentGroup = segments[0];

        if (user && !profile) {
            return;
        }

        if (!user) {
            if (!inAuthGroup) {
                router.replace("/(auth)/sign-in");
            }
            return;
        }

        if (inAuthGroup) {
            switch (profile?.role) {
                case "driver":
                    router.replace("/(driver)" as any);
                    break;
                case "moderator":
                    router.replace("/(moderator)" as any);
                    break;
                case "admin":
                    router.replace("/(admin)" as any);
                    break;
                default:
                    router.replace("/(auth)/sign-in");
            }
            return;
        }  
        // If logged in but in wrong group
        if (currentGroup === "(driver)" && profile?.role !== "driver") {
            router.replace(`/(${profile?.role})` as any);
        }

        if (currentGroup === "(moderator)" && profile?.role !== "moderator") {
            router.replace(`/(${profile?.role})` as any);
        }

        if (currentGroup === "(admin)" && profile?.role !== "admin") {
            router.replace(`/(${profile?.role})` as any);
        }
    }, [user, profile, loading, segments, router])
}