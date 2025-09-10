import {Text, View} from "react-native"
import {SignOutButton} from "@/components/clerk/SignOutButton";

const Index = () => {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text>
                Protected
            </Text>
            <SignOutButton/>
        </View>
    );
};

export default Index;