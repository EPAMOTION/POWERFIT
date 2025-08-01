# Power Fit - Landing Page

## 🏋️‍♂️ Descripción
Landing page moderna para el gimnasio Power Fit en Ciudad Juárez, con chat bot integrado con ChatGPT.

## 🚀 Características

### Diseño
- ✅ Diseño moderno y responsive
- ✅ Colores del logo (verde neón y azul oscuro)
- ✅ Animaciones y efectos visuales
- ✅ Navegación suave
- ✅ Chat bot interactivo

### Funcionalidades
- ✅ Información de horarios y planes
- ✅ Botón de contacto directo a Messenger
- ✅ Enlace al programa digital
- ✅ Chat bot con respuestas inteligentes
- ✅ Integración con ChatGPT para preguntas complejas

## 🤖 Configuración del Chat Bot con ChatGPT

### Paso 1: Obtener API Key de OpenAI
1. Ve a [OpenAI Platform](https://platform.openai.com/api-keys)
2. Crea una cuenta o inicia sesión
3. Genera una nueva API key
4. Copia la API key

### Paso 2: Configurar la API Key
1. Abre el archivo `config.js`
2. Reemplaza `'TU_API_KEY_AQUI'` con tu API key real:

```javascript
const CONFIG = {
    OPENAI_API_KEY: 'sk-tu-api-key-aqui', // Tu API key real
    CHATGPT_MODEL: 'gpt-3.5-turbo',
    MAX_TOKENS: 150,
    TEMPERATURE: 0.7
};
```

### Paso 3: Personalizar el Asistente
En el archivo `script.js`, puedes modificar el prompt del sistema para personalizar tu asistente:

```javascript
{
    role: 'system',
    content: 'Eres un asistente especializado en fitness y gimnasio llamado Power Fit. Eres amigable, profesional y conoces todo sobre rutinas de ejercicio, nutrición, equipamiento de gimnasio y motivación para el fitness. Responde en español de manera clara y concisa.'
}
```

## 📁 Estructura de Archivos

```
PAGINA WEB 2/
├── index.html          # Página principal
├── script.js           # Funcionalidades JavaScript
├── config.js           # Configuración de ChatGPT
└── README.md           # Este archivo
```

## 🎯 Funcionalidades del Chat Bot

### Respuestas Locales (Sin Internet)
- Horarios de atención
- Precios de planes
- Ubicación del gimnasio
- Información de contacto

### Respuestas con ChatGPT (Requiere API Key)
- Rutinas de ejercicio
- Consejos de nutrición
- Motivación para el fitness
- Preguntas técnicas sobre equipamiento
- Y cualquier pregunta relacionada con fitness

## 🔧 Personalización

### Cambiar Colores
Los colores están definidos en CSS variables en `index.html`:

```css
:root {
    --neon-green: #00ff00;
    --dark-blue: #000080;
    --dark-gray: #2d2d2d;
    --black: #000000;
}
```

### Modificar Información
- **Horarios**: Edita la sección con id `horarios`
- **Planes**: Modifica la sección con id `planes`
- **Contacto**: Actualiza la sección con id `contacto`

## 🌐 Despliegue

1. Sube todos los archivos a tu servidor web
2. Asegúrate de que `config.js` tenga tu API key configurada
3. Verifica que el chat bot funcione correctamente

## ⚠️ Notas Importantes

- **API Key**: Nunca compartas tu API key públicamente
- **Costo**: ChatGPT tiene un costo por uso, revisa los precios en OpenAI
- **Límites**: El bot está configurado para respuestas cortas (150 tokens máximo)

## 📞 Soporte

Para problemas técnicos o personalizaciones adicionales, contacta al desarrollador.

---

**Power Fit** - Transforma tu cuerpo y mente 💪 