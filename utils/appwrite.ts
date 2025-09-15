import { Client , Databases , Models, TablesDB} from "react-native-appwrite";


if(!process.env.EXPO_PUBLIC_APPWRITE_APP_ID) {
    throw new Error("EXPO_PUBLIC_APPWRITE_APP_ID is not set");
}


const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_APP_ID;
const BUNDLE_ID_IOS = "com.anonymous.numa-flux"
const BUNDLE_ID_ANDROID = "com.anonymous.numaflux"
const DA_ID = "68c83518000081422b29"
const SESSION_TABLE_ID = "session"


const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
    projectId:PROJECT_ID,
    platform_ios: BUNDLE_ID_IOS,
    platform_android: BUNDLE_ID_ANDROID,
    db: DA_ID,
    table:{
        session: SESSION_TABLE_ID
    }
}


const client = new Client().setEndpoint(appwriteConfig.endpoint).setProject(appwriteConfig.projectId)
.setPlatform(appwriteConfig.platform_ios).setPlatform(appwriteConfig.platform_android)

const database = new Databases(client);
const tablesDB = new TablesDB(client)
export { appwriteConfig, database , client, tablesDB };

export interface Session extends Models.Document{
    user_id: string;
    status: string;
    conv_id: string;
    tokens?: number;
    call_duration_secs: number;
    transcript?: string;
    call_summary_title?: string;
}