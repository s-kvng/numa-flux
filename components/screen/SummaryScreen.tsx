import {Gradient} from "@/components/gradient";
import {ScrollView, Text, View, StyleSheet} from "react-native";
import {useLocalSearchParams} from "expo-router";
import {useEffect, useState} from "react";
import {ConversationResponse} from "@/utils/types";
import Button from "@/components/Button";


const SummaryScreen = () => {

    const {conversationId} = useLocalSearchParams()
    const [ conversation, setConversation ] = useState<ConversationResponse>()

    console.log(" Conversation ",conversationId)

    useEffect(()=>{
        getSummary();

    },[])


    const getSummary = async () =>{

        const response = await fetch(`/api/conversations?conversationId=${conversationId}`)
        const data: {conversation: ConversationResponse} = await response.json()

        setConversation(data.conversation)

    }

    console.log(JSON.stringify(conversation, null, 2));
    return (
       <>
           <Gradient position={"bottom"} isSpeaking={false}/>
           <ScrollView contentInsetAdjustmentBehavior={"automatic"} contentContainerStyle={{ paddingHorizontal: 16}}>

               {
                   conversation?.status !== "done" && (
                       <View style={{ gap: 16 , paddingBottom: 16}}>
                           <Text style={styles.title}>We are processing your call please wait</Text>
                           <Text style={styles.subtitle}>Tis may take a few minutes</Text>
                           <Text style={styles.subtitle}>Current status : {conversation?.status}</Text>

                           <Button onPress={getSummary}>Refresh</Button>
                       </View>
                   )
               }

               {
                   conversation?.status === "done" && (
                       <View style={{ gap: 16 , paddingBottom: 16}}>
                           <Text style={styles.caption}>{conversationId}</Text>
                           <Text style={styles.title}>{conversation?.analysis?.call_summary_title}</Text>
                           <Text style={styles.subtitle}>{conversation?.analysis?.transcript_summary.trim()}</Text>
                       </View>
                   )
               }
           </ScrollView>

       </>
    );
};

export default SummaryScreen;


const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 14,
    },
    caption: {
        fontSize: 12,
        color: "gray",
    }
})