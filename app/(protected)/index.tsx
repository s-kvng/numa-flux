import {Pressable, ScrollView, Text, View, StyleSheet} from "react-native"
import {sessions} from "@/utils/sessions";
import {SignOutButton} from "@/components/clerk/SignOutButton";
import {router} from "expo-router";
import ParallaxScrollView, {blurhash} from "@/components/ParallaxScrollView";
import {Image} from "expo-image";

const Index = () => {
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

            <Text style={styles.title} > Recents </Text>
        </ParallaxScrollView>
    );
};

export default Index;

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