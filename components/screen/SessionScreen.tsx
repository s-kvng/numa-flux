import {Button, Text, View} from "react-native";
import {useConversation} from "@elevenlabs/react-native";
import {useUser} from "@clerk/clerk-expo";

const SessionScreen = () => {

    const {user} = useUser();
    const conversation = useConversation({
        onConnect: () => console.log('Connected to conversation'),
        onDisconnect: () => console.log('Disconnected from conversation'),
        onMessage: (message) => console.log('Received message:', message),
        onError: (error) => console.error('Conversation error:', error),
        onModeChange: (mode) => console.log('Conversation mode changed:', mode),
        onStatusChange: (prop) => console.log('Conversation status changed:', prop.status),
        onCanSendFeedbackChange: (prop) =>
            console.log('Can send feedback changed:', prop.canSendFeedback),
        onUnhandledClientToolCall: (params) => console.log('Unhandled client tool call:', params),
    });

    const startConversation =  async () => {

        try {
            await conversation.startSession({
                agentId: process.env.EXPO_PUBLIC_AGENT_ID,
                dynamicVariables:{
                    username: user?.username ?? "Nathan",
                    session_title: "Test",
                    session_description: "Tester",
                }
            })

        }catch (error) {
            console.log(error);
        }
    }

    const endConversation =  async () => {
        try{
            await conversation.endSession()
        }catch (error) {
            console.log(error);
        }
    }


    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff"
            }}
        >
            <Text>
                Sessions
            </Text>
            <Button title={"Start Conversation"} onPress={() => startConversation()}/>
            <Button title={"End Conversation"} color={"red"} onPress={() => endConversation()}/>
        </View>
    );
};

export default SessionScreen;