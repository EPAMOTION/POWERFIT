// Configuración para ChatGPT
// IMPORTANTE: Reemplaza 'TU_API_KEY_AQUI' con tu API key real de OpenAI
// Puedes obtener una en: https://platform.openai.com/api-keys

const CONFIG = {
    OPENAI_API_KEY: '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',
    CHATGPT_MODEL: 'gpt-3.5-turbo',
    MAX_TOKENS: 150,
    TEMPERATURE: 0.7
};

// Función para obtener la API key
function getApiKey() {
    return CONFIG.OPENAI_API_KEY;
}

// Función para verificar si la API key está configurada
function isApiKeyConfigured() {
    return CONFIG.OPENAI_API_KEY !== 'TU_API_KEY_AQUI' && CONFIG.OPENAI_API_KEY.length > 0;
} 