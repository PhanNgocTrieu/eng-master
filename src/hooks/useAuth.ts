"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

interface AuthState {
    user: User | null;
    session: Session | null;
    loading: boolean;
    error: string | null;
}

export function useAuth() {
    const [state, setState] = useState<AuthState>({
        user: null,
        session: null,
        loading: true,
        error: null,
    });

    const supabase = createClient();

    // Get initial session
    useEffect(() => {
        const getSession = async () => {
            try {
                const { data: { session }, error } = await supabase.auth.getSession();
                if (error) throw error;

                setState({
                    user: session?.user ?? null,
                    session,
                    loading: false,
                    error: null,
                });
            } catch (error) {
                setState(prev => ({
                    ...prev,
                    loading: false,
                    error: (error as Error).message,
                }));
            }
        };

        getSession();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setState({
                    user: session?.user ?? null,
                    session,
                    loading: false,
                    error: null,
                });
            }
        );

        return () => subscription.unsubscribe();
    }, [supabase.auth]);

    // Sign in with email/password
    const signIn = useCallback(
        async (email: string, password: string) => {
            setState(prev => ({ ...prev, loading: true, error: null }));

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                setState(prev => ({ ...prev, loading: false, error: error.message }));
                return { error };
            }

            setState({
                user: data.user,
                session: data.session,
                loading: false,
                error: null,
            });

            return { data };
        },
        [supabase.auth]
    );

    // Sign up with email/password
    const signUp = useCallback(
        async (email: string, password: string, fullName?: string) => {
            setState(prev => ({ ...prev, loading: true, error: null }));

            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                    },
                },
            });

            if (error) {
                setState(prev => ({ ...prev, loading: false, error: error.message }));
                return { error };
            }

            setState(prev => ({ ...prev, loading: false }));
            return { data };
        },
        [supabase.auth]
    );

    // Sign out
    const signOut = useCallback(async () => {
        setState(prev => ({ ...prev, loading: true }));

        const { error } = await supabase.auth.signOut();

        if (error) {
            setState(prev => ({ ...prev, loading: false, error: error.message }));
            return { error };
        }

        setState({
            user: null,
            session: null,
            loading: false,
            error: null,
        });

        return {};
    }, [supabase.auth]);

    // Sign in with OAuth provider
    const signInWithProvider = useCallback(
        async (provider: "google" | "facebook") => {
            const { data, error } = await supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });

            if (error) {
                setState(prev => ({ ...prev, error: error.message }));
                return { error };
            }

            return { data };
        },
        [supabase.auth]
    );

    return {
        user: state.user,
        session: state.session,
        loading: state.loading,
        error: state.error,
        signIn,
        signUp,
        signOut,
        signInWithProvider,
        isAuthenticated: !!state.user,
    };
}
