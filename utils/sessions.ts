import {ImageSourcePropType} from "react-native";

interface Session {
    id: number;
    title: string;
    description: string;
    imageUrl: ImageSourcePropType | undefined;
}


export const sessions: Session[] = [
    {
        id: 1,
        title : "Forest Path",
        description : "Mindful walking through nature",
        imageUrl : require("@/assets/images/forest-path.png"),
    },
    {
        id: 2,
        title : "Mountain View",
        description : "Grounding mountain meditation practice",
        imageUrl : require("@/assets/images/mountain-view.png"),
    },
    {
        id: 3,
        title : "Ocean waves",
        description : "Calming waves meditation session",
        imageUrl : require("@/assets/images/ocean-wave.png"),
    },
    {
        id: 4,
        title : "Sunrise Sky",
        description : "Morning mindful practice",
        imageUrl : require("@/assets/images/sunrise-sky.png"),
    }

]