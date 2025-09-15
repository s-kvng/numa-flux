import { ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { ElevenLabsProvider } from "@elevenlabs/react-native";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";

const RootLayoutWithAuth = () => {
    const { isSignedIn, isLoaded } = useAuth();

    if (!isLoaded) {
        return null;
    }

    return (
        <Stack>
            <Stack.Protected guard={isSignedIn}>
                <Stack.Screen name="(protected)" options={{ headerShown: false }} />
            </Stack.Protected>

            <Stack.Protected guard={!isSignedIn}>
                <Stack.Screen name="(public)" options={{ headerShown: false }} />
            </Stack.Protected>
        </Stack>
    );
};

export default function RootLayout() {
    return (
        <ClerkProvider
            tokenCache={tokenCache}
            publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!}
        >
            {/* 👇 Provider should wrap the whole app, outside the navigator */}
            <ElevenLabsProvider
            >
                <RootLayoutWithAuth />
            </ElevenLabsProvider>
        </ClerkProvider>
    );
}
