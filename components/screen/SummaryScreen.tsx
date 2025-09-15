import {Gradient} from "@/components/gradient";
import {ScrollView, Text, View, StyleSheet} from "react-native";
import {useLocalSearchParams, useRouter} from "expo-router";
import {useEffect, useState} from "react";
import {ConversationResponse} from "@/utils/types";
import Button from "@/components/Button";
import {appwriteConfig, tablesDB} from "@/utils/appwrite";
import {ID} from "react-native-appwrite";
import {useUser} from "@clerk/clerk-expo";


const SummaryScreen = () => {

    const router = useRouter();

    const {conversationId} = useLocalSearchParams()
    const [ conversation, setConversation ] = useState<ConversationResponse>()
    const [ isSaving, setIsSaving ] = useState<boolean>(false)

    const {user} = useUser()

    console.log(" Conversation ",conversationId)

    useEffect(()=>{
        getSummary();

    },[])


    const getSummary = async () =>{

        const response = await fetch(`/api/conversations?conversationId=${conversationId}`)
        const data: {conversation: ConversationResponse} = await response.json()

        setConversation(data.conversation)

    }

    const saveAndContinue = async () => {
        try {
            setIsSaving(true);
            await tablesDB.createRow(
                appwriteConfig.db,
                appwriteConfig.table.session,
                ID.unique(),
                {
                    user_id: user?.id,
                    status: conversation?.status,
                    conv_id: conversationId,
                    tokens: Number(conversation?.metadata.cost),
                    call_duration_secs: Number(conversation?.metadata.call_duration_secs),
                    transcript: conversation?.transcript.map((t)=> t.message).join("\n"),
                    call_summary_title: conversation?.analysis.call_summary_title,
                }

            )


            router.dismissAll();
        }catch(err){
            console.log(err)
        }finally {
            setIsSaving(false);
        }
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

                           <Text style={styles.title}>Stats</Text>
                           <Text style={styles.subtitle}> {conversation.metadata.call_duration_secs} seconds</Text>

                           <Text style={styles.subtitle}> {conversation.metadata.cost} tokens </Text>
                           <Text style={styles.subtitle}>{new Date(conversation?.metadata.start_time_unix_secs! * 1000).toLocaleString()}</Text>

                           <Text style={styles.title}>Transcript</Text>
                           <Text style={styles.subtitle}>{ conversation.transcript.map((t) => t.message).join("\n")}</Text>

                           <View style={{ alignItems: "center"}}>
                               <Button onPress={()=> saveAndContinue()}> {isSaving ? <Text>Saving</Text> : <Text>Save and Continue</Text>} </Button>
                           </View>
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