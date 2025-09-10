import {Text, View} from "react-native"
import {SignIn} from "@/components/clerk/SignIn";

const Index = () => {
    return (
        <SignIn signUpUrl={"/sign-up"} scheme={"numaflux"}/>
    );
};

export default Index;