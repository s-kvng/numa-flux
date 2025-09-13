import {PropsWithChildren} from "react";
import { StyleSheet, View, Text} from "react-native";
import Animated, {interpolate, useAnimatedRef, useAnimatedStyle, useScrollViewOffset} from "react-native-reanimated";
import {sessions} from "@/utils/sessions";
import {Image} from "expo-image";
import Button from "@/components/Button";

export const blurhash = "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[" as string;

const HEADER_HEIGHT = 400

const ParallaxScrollView = ({children}: PropsWithChildren) => {

    const scrollRef = useAnimatedRef<Animated.ScrollView>()
    const scrollOffset = useScrollViewOffset(scrollRef)

    const headerAnimatedStyle = useAnimatedStyle(() => {

        const translateY = scrollOffset.value <= 0 ? interpolate(scrollOffset.value, [-HEADER_HEIGHT, 0],
            [-HEADER_HEIGHT / 2, 0])
            : 0; //no transform when scrolling up  - let natural scroll handle

        const scale = scrollOffset.value <= 0 ? interpolate(scrollOffset.value, [-HEADER_HEIGHT, 0], [2, 1])
            : 1; // no scaling when scrolling up

        return {
            transform: [
                {
                    translateY,
                },
                {
                    scale,
                },
            ],
        };
    });

    const todaySession = sessions[Math.floor(Math.random() * sessions.length)];

    return (
        <View style={styles.container}>
            <Animated.ScrollView
            ref={scrollRef}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            >
                <Animated.View style={[headerAnimatedStyle, {height: HEADER_HEIGHT, overflow: "hidden"}]}>
                <Image
                source={todaySession.imageUrl}
                placeholder={blurhash}
                style={{
                    width: "100%",
                    height: HEADER_HEIGHT
                }}

                />
                </Animated.View>

                <View style={styles.headerContainer}>
                    <View style={{flex: 1}}/>

                    <View style={styles.headerContent}>
                        <Text style={styles.headerSubtitle}>Feature Session</Text>
                        <Text style={styles.headerTitle}>{todaySession.title}</Text>
                        <Text style={styles.headerDescription}>{todaySession.description}</Text>
                        <Button>Start Button</Button>
                    </View>

                </View>
                {children}
            </Animated.ScrollView>

        </View>
    );
};

export default ParallaxScrollView;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerSubtitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "white",
        opacity: 0.5,
    },
    headerTitle: {
        fontSize: 48,
        fontWeight: "bold",
        color: "white",
    },
    headerDescription:{
        fontSize: 16,
        color: "white",
    },
    headerContainer: {
        position: "absolute",
        width: "100%",
        height: HEADER_HEIGHT,
        experimental_backgroundImage: "linear-gradient(to bottom, rgba(0, 0, 0,0) 0%, rgba(0, 0, 0, 1) 100%)',)"
    },
    headerContent:{
        flex: 2,
        justifyContent: "center",
        alignItems: "center",
        gap: 8
    }
})