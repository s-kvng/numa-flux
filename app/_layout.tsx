import {ClerkProvider, useAuth} from "@clerk/clerk-expo"
import {tokenCache} from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";

const RootLayoutWithAuth = () =>{
    const { isSignedIn , isLoaded} = useAuth()

    if(!isLoaded){
        return null;
    }

    return (
        <Stack>
            <Stack.Protected guard={isSignedIn}>
                <Stack.Screen name={"(protected)"}/>
            </Stack.Protected>

            <Stack.Protected guard={!isSignedIn}>
                <Stack.Screen name={"(public)"} options={{ headerShown: false }}/>
            </Stack.Protected>
        </Stack>
    )
}

export default function RootLayout() {
  return (
      <ClerkProvider tokenCache={tokenCache} publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}>
        <RootLayoutWithAuth/>
      </ClerkProvider>
  );
}
