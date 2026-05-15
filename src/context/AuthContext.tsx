import type { Session } from "@supabase/supabase-js";
import { useRouter } from "expo-router";
import React, { createContext, useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { AuthContextType, AuthUser, Profile } from "../types/auth";

export const AuthContext = createContext<AuthContextType>({
    user: null,
    profile: null,
    role: null,
    loading: true,
    signOut: async () => { },
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const fetchProfile = useCallback(async (userId: string) => {
        try {
            const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single();
            if (error && error.code !== "PGRST116") {
                console.error("Error fetching profile:", error);
                return null;
            }
            return data;
        } catch (error) {
            console.error("Error fetching profile:", error);
            return null;
        }
    }, []);

    const handleAuthStateChange = useCallback(
        async (session: Session | null) => {
            if (session?.user) {
                const authUser: AuthUser = {
                    id: session.user.id,
                    email: session.user.email || "",
                    email_confirmed_at: session.user.email_confirmed_at || null,
                    user_metadata: session.user.user_metadata || {},
                };
                setUser(authUser);

                const userProfile = await fetchProfile(session.user.id);
                setProfile(userProfile ?? null);
            } else {
                setUser(null);
                setProfile(null);
            }
            setLoading(false);
        },
        [fetchProfile]
    );

    useEffect(() => {
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            handleAuthStateChange(session);
        });

        return () => {
            subscription?.unsubscribe();
        };
    }, [handleAuthStateChange]);

    const signOut = useCallback(async () => {
        try {
            await supabase.auth.signOut();
            setUser(null);
            setProfile(null);
            router.replace("/(auth)/sign-in");
        } catch (error) {
            console.error("Error signing out:", error);
        }
    }, [router]);

    const value: AuthContextType = {
        user,
        profile,
        role: profile?.role || null,
        loading,
        signOut,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = React.useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}