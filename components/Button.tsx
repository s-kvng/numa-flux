import {Pressable , PressableProps, Text, StyleSheet} from "react-native";
import {useState} from "react";

interface AdditionalProps{
    canEnd? : boolean;
}

export default function Button({children, disabled, canEnd, ...props}: PressableProps & AdditionalProps){

    const [isPressed, setIsPressed] = useState(false)

    return(
        <Pressable style={[styles.button, isPressed && styles.buttonPressed , disabled && styles.buttonDisabled, canEnd && styles.buttonEnd]}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
                   disabled={disabled}
                   {...props}
        >
            {
                typeof children === "string" ? (<Text style={styles.text}>{children}</Text>) : (children)
            }
        </Pressable>
    )
};


const styles = StyleSheet.create({
    button:{
        backgroundColor: "cyan",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    text: {
        color: "black"
    },
    buttonPressed: {
        backgroundColor: "cyan",
        opacity: 0.6
    },
    buttonDisabled: {
        backgroundColor: "gray",
        opacity: 0.5
    },
    buttonEnd:{
        backgroundColor: "red",
    }
})