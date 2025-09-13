// =============================
// Transcript
// =============================
interface ConversationTurnMetrics {
    metrics: {
        convai_tts_service_ttfb?: {
            elapsed_time: number;
        };
        [key: string]: any;
    };
}

interface TranscriptEntry {
    role: "user" | "agent" | "system";
    message: string;
    multivoice_message: string | null;
    tool_calls: any[]; // can refine with a ToolCall interface
    tool_results: any[]; // can refine with a ToolResult interface
    feedback: any | null;
    llm_override: any | null;
    time_in_call_secs: number;
    conversation_turn_metrics?: ConversationTurnMetrics;
    rag_retrieval_info: any | null;
    llm_usage: any | null;
    interrupted: boolean;
    original_message: string | null;
    source_medium: string | null;
}

// =============================
// Metadata
// =============================
interface DeletionSettings {
    deletion_time_unix_secs: number | null;
    deleted_logs_at_time_unix_secs: number | null;
    deleted_audio_at_time_unix_secs: number | null;
    deleted_transcript_at_time_unix_secs: number | null;
    delete_transcript_and_pii: boolean;
    delete_audio: boolean;
}

interface Feedback {
    overall_score: number | null;
    likes: number;
    dislikes: number;
}

interface LlmUsage {
    irreversible_generation: { model_usage: Record<string, any> };
    initiated_generation: { model_usage: Record<string, any> };
}

interface Charging {
    dev_discount: boolean;
    is_burst: boolean;
    tier: string;
    llm_usage: LlmUsage;
    llm_price: number;
    llm_charge: number;
    call_charge: number;
}

interface FeaturesUsage {
    language_detection: { enabled: boolean; used: boolean };
    transfer_to_agent: { enabled: boolean; used: boolean };
    transfer_to_number: { enabled: boolean; used: boolean };
    multivoice: { enabled: boolean; used: boolean };
    dtmf_tones: { enabled: boolean; used: boolean };
    external_mcp_servers: { enabled: boolean; used: boolean };
    pii_zrm_workspace: boolean;
    pii_zrm_agent: boolean;
    tool_dynamic_variable_updates: { enabled: boolean; used: boolean };
    is_livekit: boolean;
    voicemail_detection: { enabled: boolean; used: boolean };
    workflow: {
        enabled: boolean;
        tool_node: { enabled: boolean; used: boolean };
    };
    agent_testing: {
        enabled: boolean;
        tests_ran_after_last_modification: boolean;
        tests_ran_in_last_7_days: boolean;
    };
}

interface ElevenAssistant {
    is_eleven_assistant: boolean;
}

interface Metadata {
    start_time_unix_secs: number;
    accepted_time_unix_secs: number;
    call_duration_secs: number;
    cost: number;
    deletion_settings: DeletionSettings;
    feedback: Feedback;
    authorization_method: string;
    charging: Charging;
    phone_call: any | null;
    batch_call: any | null;
    termination_reason: string;
    error: any | null;
    main_language: string;
    rag_usage: any | null;
    text_only: boolean;
    features_usage: FeaturesUsage;
    eleven_assistant: ElevenAssistant;
    initiator_id: string | null;
    conversation_initiation_source: string;
    conversation_initiation_source_version: string;
    timezone: string | null;
}

// =============================
// Analysis
// =============================
interface Analysis {
    evaluation_criteria_results: Record<string, any>;
    data_collection_results: Record<string, any>;
    call_successful: "success" | "failed" | string;
    transcript_summary: string;
    call_summary_title: string;
}

// =============================
// Conversation Initiation Client Data
// =============================
interface ConversationConfigOverride {
    tts: {
        voice_id: string | null;
        stability: number | null;
        speed: number | null;
        similarity_boost: number | null;
    };
    conversation: {
        text_only: boolean | null;
    };
    agent: {
        first_message: string | null;
        language: string | null;
        prompt: string | null;
    };
}

interface SourceInfo {
    source: string | null;
    version: string | null;
}

interface DynamicVariables {
    session_title: string;
    system__agent_id: string;
    system__timezone: string | null;
    system__caller_id: string | null;
    system__time_utc: string;
    session_description: string;
    system__called_number: string | null;
    system__time: string;
    system__conversation_id: string;
    system__call_duration_secs: number;
    system__call_sid: string | null;
    username: string;
    system__current_agent_id: string;
}

interface ConversationInitiationClientData {
    conversation_config_override: ConversationConfigOverride;
    custom_llm_extra_body: Record<string, any>;
    user_id: string | null;
    source_info: SourceInfo;
    dynamic_variables: DynamicVariables;
}

// =============================
// Root Response
// =============================
export interface ConversationResponse {
    agent_id: string;
    conversation_id: string;
    status: "done" | "processing" | "failed";
    user_id: string | null;
    transcript: TranscriptEntry[];
    metadata: Metadata;
    analysis: Analysis;
    conversation_initiation_client_data: ConversationInitiationClientData;
    has_audio: boolean;
    has_user_audio: boolean;
    has_response_audio: boolean;
}
