import {Pressable, ScrollView, Text, View} from "react-native"
import {sessions} from "@/utils/sessions";
import {SignOutButton} from "@/components/clerk/SignOutButton";
import {router} from "expo-router";

const Index = () => {
    return (
       <ScrollView contentInsetAdjustmentBehavior={"automatic"}>
           {
               sessions.map((session)=>(
                   <Pressable key={session.id} style={{borderWidth: 1 , padding: 16 , marginVertical: 6}}
                   onPress={()=> router.navigate({
                       pathname: "/session",
                       params: { sessionId : session.id}
                   })}
                   >
                       <Text>{session.title}</Text>
                   </Pressable>
               ))
           }
       </ScrollView>
    );
};

export default Index;