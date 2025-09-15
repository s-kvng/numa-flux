import {Pressable, ScrollView, Text, View, StyleSheet} from "react-native"
import {sessions} from "@/utils/sessions";
import {SignOutButton} from "@/components/clerk/SignOutButton";
import {useRouter} from "expo-router";
import ParallaxScrollView, {blurhash} from "@/components/ParallaxScrollView";
import {Image} from "expo-image";
import {useEffect, useMemo, useState} from "react";
import {appwriteConfig, database, Session, tablesDB} from "@/utils/appwrite";
import {Query} from "react-native-appwrite";
import {useUser} from "@clerk/clerk-expo";
import {Ionicons} from "@expo/vector-icons";

const Index = () => {
    const router = useRouter();
    const [ sessionHistory , setSessionHistory ] = useState<Session[]>([]);
    const {user} = useUser()


    useEffect(() => {
        fetchSessions()
    }, [])

    const fetchSessions = async () => {

        if(!user){
            alert("No user found")
            return;
        }

        try {
            const documents = await tablesDB.listRows(appwriteConfig.db, appwriteConfig.table.session,
                [Query.equal("user_id", user.id)]
                )

            console.log(JSON.stringify(documents, null, 2))

            setSessionHistory(documents.rows as unknown as Session[])
        }catch (error) {
            console.log(error);
        }
    }


    return (
        <ParallaxScrollView>
            <Text style={styles.title} >Explore sessions</Text>

           <ScrollView horizontal showsHorizontalScrollIndicator={false} contentInsetAdjustmentBehavior={"automatic"}
           contentContainerStyle={{paddingLeft: 16, gap: 16}}
           >
               {
                   sessions.map((session)=>(
                       <Pressable key={session.id} style={styles.sessionContainer}
                       onPress={()=> router.navigate({
                           pathname: "/session",
                           params: { sessionId : session.id}
                       })}
                       >

                           <Image
                               source={session.imageUrl}
                               placeholder={blurhash}
                               transition={1000}
                               contentFit={"cover"}
                               style={styles.sessionImage}
                           />

                           <View
                           style={{
                               position: "absolute",
                               width: "100%",
                               height: "100%",
                               experimental_backgroundImage: "linear-gradient(to bottom, rgba(0, 0, 0,0) 0%, rgba(0, 0, 0, 1) 100%)",
                               borderRadius: 16
                           }}
                           >

                           <Text style={styles.sessionTitle}>{session.title}</Text>
                           </View>

                       </Pressable>
                   ))
               }
           </ScrollView>

           <View style={{
               flexGrow: 1,
               flexDirection: "row",
               justifyContent: "space-between",
               alignItems: "center",
               paddingRight: 16,
           }}>
               <Text style={styles.title} > Recents </Text>
               <Pressable onPress={fetchSessions}>
                   <Ionicons name={"refresh-circle-sharp"} size={32} color={"blue"}/>
               </Pressable>
           </View>

            <View style={{ marginBottom: 50}}>
                {sessionHistory.length > 0 ? (
                    sessionHistory.map((session, i) => (
                        <SessionCard session={session} key={session.$id} />
                    ))
                ): <Text>No Sessions found</Text>}
            </View>
        </ParallaxScrollView>
    );
};

export default Index;


const SessionCard = ({session}: {session: Session}) => {
    const [ isExpanded, setExpanded ] = useState(false);
    const randomEmoji = useMemo(()=>{

        return ["🌱","🌊","☀️","💵","💦","🍭","🍃","🐬","❤️","🍾"][Math.floor(Math.random()*10)];
    },[])


    return(
        <View style={{
            borderRadius: 16,
            padding: 16,
            marginHorizontal: 16,
            backgroundColor: "white",
            gap: 8,
            marginBottom: 16
        }}>

            <Text style={{fontSize: 24}}>{randomEmoji}</Text>
            <Text style={{fontSize: 20, fontWeight: "bold"}}>{session.call_summary_title}</Text>

            {
                isExpanded ? (
                   <>
                       <Text style={{fontSize: 16}}>{session.transcript}</Text>
                       <Pressable onPress={()=>setExpanded(false)}>
                           <Text style={{fontSize: 16, color:"blue"}}>Read less</Text>
                       </Pressable>
                   </>

                ) : (
                    <Pressable onPress={()=> setExpanded(true)}>
                        <Text style={{fontSize: 16, color: "blue"}}>Read more</Text>
                    </Pressable>
                )
            }

            <Text style={{fontSize: 16}}>{session.call_duration_secs} secs , {session.tokens} tokens</Text>
            <Text style={{fontSize: 14}}>
                {
                    new Date(session.$createdAt).toLocaleDateString("en-US", {
                        weekday: "long",
                    })
                }
            </Text>


        </View>
    )
}


const styles = StyleSheet.create({
    title : {
        fontSize: 24,
        fontWeight: "bold",
        padding: 16
    },
    sessionContainer:{
        position: "relative",
    },
    sessionImage: {
        width: 250,
        height: 140,
        borderRadius: 16,
        overflow: "hidden",
    },
    sessionTitle: {
        position: "absolute",
        width: "100%",
        bottom: 16,
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        color: "white",
    }
})