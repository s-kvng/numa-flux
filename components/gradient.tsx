import {StyleSheet, View, Dimensions} from "react-native";
import {Canvas, Rect, RadialGradient, vec, Blur} from "@shopify/react-native-skia";
import {useDerivedValue, useSharedValue, withRepeat, withSpring, withTiming} from "react-native-reanimated";
import {useEffect} from "react";


type GradientPosition = "top" | "bottom" | "center" | "right";

interface GradientProps {
    position: GradientPosition;
    isSpeaking: boolean;
}

// get full screen dimension
const { width, height } = Dimensions.get("screen");

// Color config
const Colors = {
    white : "#FFFFFF",
    teal : "#5AC8FA",
    mediumBlue: "#007AFF",
    lightBlue: "#4DA6FF",
    iceBlue: "#E6F3FF"
}

//Visual Constants
const VISUAL_CONFIG ={
    blur: 9,
    center: {
        x : width/2,
        y : height/2
    }
} as const;

//Snimated Config
const ANIMATION_CONFIG = {
    duration : {
        MOUNT: 2000,
        SPEAKING_TRANSITION : 1000,
        QUIET_TRANSITION : 400,
        PULSE: 1000
    },
    spring:{
        damping: 10,
        stiffness: 50
    }
} as const;

// Radius scaling constants
const RADIUS_CONFIG = {
    minScale: 0.5,
    maxScale: 1.4,
    speakingScale: 1.0,
    quietScale: 0.6,
    baseRadius: {
        default: width,
        speaking: width/ 4
    },
} as const;

const getTargetY = (pos: GradientPosition) =>{
    switch (pos){
        case "top":
            return 0;
        case "center":
            return VISUAL_CONFIG.center.y;
        case "bottom":
            return height;
        default:
            return VISUAL_CONFIG.center.y;
    }
}


// helper
const calculateRadiusBounds = (baseRadius: number) =>{
    "worklet";
    return {
        min : baseRadius * RADIUS_CONFIG.minScale,
        max : baseRadius * RADIUS_CONFIG.maxScale,
    }
}

const calculateTargetRadius = (baseRadius: number, isSpeaking: boolean) =>{
    "worklet";

    const {min, max} = calculateRadiusBounds(baseRadius);
    const scale = isSpeaking ? RADIUS_CONFIG.speakingScale : RADIUS_CONFIG.quietScale;

    return min + (max - min) * scale;
}

export const Gradient = ({position, isSpeaking}: GradientProps) => {
    const animatedY = useSharedValue(0);
    const radiusScale = useSharedValue(1);
    const baseRadiusValue = useSharedValue(RADIUS_CONFIG.baseRadius.default);
    const mountRadius = useSharedValue(0);

    const center = useDerivedValue(()=>{
        return vec(VISUAL_CONFIG.center.x , animatedY.value);
    })
    const animatedRadius = useDerivedValue(()=>{
        const {min , max} = calculateRadiusBounds(baseRadiusValue.value);
        const calculatedRadius = min + (max -min) * radiusScale.value;

        return mountRadius.value < calculatedRadius ? mountRadius.value : calculatedRadius;
    })

    useEffect(() => {
        const targetY = getTargetY(position);
        animatedY.value = withSpring(targetY, ANIMATION_CONFIG.spring )
    }, [position, animatedY]);


    useEffect(() => {
        animatedY.value = getTargetY(position);
    }, [])

    useEffect(() => {
        const targetRadius = calculateTargetRadius(RADIUS_CONFIG.baseRadius.default, isSpeaking);
        mountRadius.value = withTiming(targetRadius, {
            duration: ANIMATION_CONFIG.duration.MOUNT
        });
    }, []);


    // animate to center when isSpeaking is true
    useEffect(() => {
        const duration = ANIMATION_CONFIG.duration.SPEAKING_TRANSITION;

        if(isSpeaking){
            baseRadiusValue.value = withTiming(RADIUS_CONFIG.baseRadius.speaking)
            animatedY.value = withTiming(getTargetY("center"), {duration})
        }else{
            baseRadiusValue.value = withTiming(RADIUS_CONFIG.baseRadius.default);
            animatedY.value = withTiming(getTargetY(position), {duration});
        }
    }, [isSpeaking, baseRadiusValue, animatedY, position]);


    // pulsing animation
    useEffect(()=>{
        if(isSpeaking){
            radiusScale.value = withRepeat(withTiming(RADIUS_CONFIG.speakingScale, {duration : ANIMATION_CONFIG.duration.SPEAKING_TRANSITION}), -1 , true)
        }else{
            radiusScale.value = withTiming(RADIUS_CONFIG.quietScale, {duration: ANIMATION_CONFIG.duration.QUIET_TRANSITION})
        }
    },[isSpeaking,radiusScale])


    return(
        <View style={StyleSheet.absoluteFill}>
            <Canvas style={{ flex: 1 }}>
                <Rect x={0} y={0} width={width} height={height}>
                    <RadialGradient
                        c={center}
                        r={animatedRadius}
                        colors={[Colors.mediumBlue, Colors.lightBlue, Colors.teal, Colors.iceBlue, Colors.white]}
                    />
                    <Blur blur={VISUAL_CONFIG.blur} mode={"clamp"}/>
                </Rect>
            </Canvas>
        </View>
    )
}