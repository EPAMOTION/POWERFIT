// Variables globales
let chatOpen = false;

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas las funcionalidades
    initSmoothScrolling();
    initMobileMenu();
    initChatBot();
    initScrollEffects();
});

// Navegación suave
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Menú móvil
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            const navLinks = document.querySelector('.hidden.md\\:flex');
            if (navLinks) {
                navLinks.classList.toggle('hidden');
                navLinks.classList.toggle('flex');
                navLinks.classList.toggle('flex-col');
                navLinks.classList.toggle('absolute');
                navLinks.classList.toggle('top-full');
                navLinks.classList.toggle('left-0');
                navLinks.classList.toggle('w-full');
                navLinks.classList.toggle('bg-black');
                navLinks.classList.toggle('bg-opacity-90');
                navLinks.classList.toggle('p-4');
            }
        });
    }
}



// Chat Bot
function initChatBot() {
    const chatBtn = document.getElementById('chat-btn');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const sendChat = document.getElementById('send-chat');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    
    // Abrir/cerrar chat
    if (chatBtn && chatWindow) {
        chatBtn.addEventListener('click', function() {
            if (chatOpen) {
                chatWindow.style.display = 'none';
                chatOpen = false;
            } else {
                chatWindow.style.display = 'block';
                chatOpen = true;
                chatInput.focus();
            }
        });
    }
    
    // Cerrar chat
    if (closeChat) {
        closeChat.addEventListener('click', function() {
            chatWindow.style.display = 'none';
            chatOpen = false;
        });
    }
    
    // Enviar mensaje
    if (sendChat && chatInput) {
        sendChat.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// Función para enviar mensaje en el chat
async function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const message = chatInput.value.trim();
    
    if (message) {
        // Agregar mensaje del usuario
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Mostrar indicador de escritura
        showTypingIndicator();
        
        try {
            // Obtener respuesta del bot (local o ChatGPT)
            const botResponse = await getBotResponse(message);
            
            // Ocultar indicador de escritura
            hideTypingIndicator();
            
            // Agregar respuesta del bot
            addChatMessage(botResponse, 'bot');
            
            // Si la respuesta sugiere redirigir a Messenger, agregar botón
            if (botResponse.includes('Messenger') || botResponse.includes('redirija')) {
                setTimeout(() => {
                    addMessengerButton();
                }, 500);
            }
        } catch (error) {
            hideTypingIndicator();
            addChatMessage('Lo siento, hay un problema de conexión. ¿Podrías intentar de nuevo?', 'bot');
        }
    }
}

// Función para agregar mensaje al chat
function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'mb-4';
    
    const messageBubble = document.createElement('div');
    messageBubble.className = sender === 'user' 
        ? 'bg-neon-green text-black p-3 rounded-lg max-w-xs ml-auto' 
        : 'bg-dark-blue text-white p-3 rounded-lg max-w-xs';
    
    messageBubble.innerHTML = `<p>${message}</p>`;
    messageDiv.appendChild(messageBubble);
    chatMessages.appendChild(messageDiv);
    
    // Scroll al final del chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para obtener respuesta del bot
async function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Preguntas básicas que el bot local puede manejar
    if (lowerMessage.includes('horario') || lowerMessage.includes('hora') || lowerMessage.includes('cuando') || lowerMessage.includes('abierto')) {
        return '¡Perfecto! En Power Fit estamos abiertos de Lunes a Viernes de 7:30 a.m. a 12:00 p.m. y de 4:30 p.m. a 9:00 p.m. ¡Ven a entrenar cuando mejor te convenga! 💪';
    }
    
    if (lowerMessage.includes('precio') || lowerMessage.includes('costo') || lowerMessage.includes('plan') || lowerMessage.includes('cuanto') || lowerMessage.includes('pagar')) {
        return '¡Excelente pregunta! En Power Fit tenemos dos planes increíbles:\n\n🏋️‍♂️ **Plan Básico**: $400 MXN/mes\n- Acceso libre al gimnasio\n- Uso de máquinas y pesas\n- Ideal para personas con experiencia\n\n👨‍💼 **Plan Personalizado**: $700 MXN/mes (MÁS POPULAR)\n- Rutina personalizada\n- Entrenador calificado\n- Seguimiento personalizado\n- Evaluación física mensual\n\n¿Cuál te interesa más? ¡Te ayudo a elegir!';
    }
    
    if (lowerMessage.includes('dirección') || lowerMessage.includes('ubicación') || lowerMessage.includes('donde') || lowerMessage.includes('lugar')) {
        return '¡Nos encuentras en Cuicuilco #5772 Col. Libertad, Ciudad Juárez, Chihuahua! 🏢 Estamos en una ubicación súper accesible. ¡Ven a conocernos y transforma tu vida con Power Fit! 💪';
    }
    
    if (lowerMessage.includes('contacto') || lowerMessage.includes('hablar') || lowerMessage.includes('mensaje')) {
        return '¡Por supuesto! Para contacto directo y personalizado, puedes usar Messenger. Nuestro equipo estará encantado de atenderte y resolver todas tus dudas. ¿Te gustaría que te redirija? 📱';
    }
    
    if (lowerMessage.includes('equipamiento') || lowerMessage.includes('maquinas') || lowerMessage.includes('pesas') || lowerMessage.includes('equipo')) {
        return '¡En Power Fit contamos con equipamiento de PRIMERA CALIDAD! 🏋️‍♂️ Tenemos máquinas de última generación y pesas libres para todos los niveles. ¡Todo lo que necesitas para alcanzar tus objetivos fitness! 💪';
    }
    
    if (lowerMessage.includes('entrenador') || lowerMessage.includes('personal') || lowerMessage.includes('instructor')) {
        return '¡Nuestros entrenadores son INCREÍBLES! 👨‍💼 Son profesionales certificados y experimentados que te guiarán en tu transformación física. En el Plan Personalizado tendrás seguimiento completo. ¡Tu éxito es nuestra prioridad! 🎯';
    }
    
    if (lowerMessage.includes('power fit') || lowerMessage.includes('powerfit')) {
        return '¡Power Fit es EL MEJOR gimnasio de Ciudad Juárez! 💪 Transformamos cuerpos y mentes con equipamiento de primera calidad y entrenadores profesionales. ¡Tu viaje fitness comienza aquí! 🚀';
    }
    
    if (lowerMessage.includes('hola') || lowerMessage.includes('buenos días') || lowerMessage.includes('buenas') || lowerMessage.includes('hey')) {
        return '¡Hola! 👋 Soy el asistente virtual de Power Fit. ¡Estoy aquí para ayudarte en tu viaje fitness! Puedo informarte sobre horarios, planes, rutinas, nutrición y mucho más. ¿En qué puedo ayudarte hoy? 💪';
    }
    
    if (lowerMessage.includes('gracias') || lowerMessage.includes('ok') || lowerMessage.includes('vale') || lowerMessage.includes('perfecto')) {
        return '¡De nada! 😊 Es un placer ayudarte. Si tienes más preguntas sobre Power Fit, fitness, rutinas o cualquier cosa, ¡no dudes en preguntarme! ¡Estoy aquí para ti! 💪';
    }
    
    if (lowerMessage.includes('programa') || lowerMessage.includes('entrenamiento') || lowerMessage.includes('rutina')) {
        return '¡Excelente! En Power Fit tenemos un PROGRAMA DE ENTRENAMIENTO completo y personalizado. Puedes acceder a rutinas detalladas, ejercicios específicos y seguimiento profesional. ¡Todo está disponible en nuestros recursos digitales! 💪';
    }
    
    if (lowerMessage.includes('alimenticio') || lowerMessage.includes('nutrición') || lowerMessage.includes('dieta') || lowerMessage.includes('comida')) {
        return '¡Perfecto! En Power Fit también te ayudamos con tu PLAN ALIMENTICIO. Tenemos guías nutricionales personalizadas que complementan perfectamente tu entrenamiento. ¡La nutrición es clave para alcanzar tus objetivos! 🥗';
    }
    
    if (lowerMessage.includes('ejercicio') || lowerMessage.includes('ejercicios') || lowerMessage.includes('movimiento')) {
        return '¡Genial! En Power Fit tenemos una amplia biblioteca de EJERCICIOS para todos los niveles. Desde principiantes hasta avanzados, encontrarás rutinas que se adapten a tus necesidades. ¡Cada ejercicio está explicado paso a paso! 🏋️‍♂️';
    }
    
    if (lowerMessage.includes('pregunta') || lowerMessage.includes('duda') || lowerMessage.includes('frecuente')) {
        return '¡Claro! Tenemos una sección de PREGUNTAS FRECUENTES donde encontrarás respuestas a las dudas más comunes sobre entrenamiento, nutrición, horarios y servicios. ¡Todo organizado para facilitarte la información! ❓';
    }
    
    if (lowerMessage.includes('vip') || lowerMessage.includes('exclusivo') || lowerMessage.includes('premium')) {
        return '¡El programa VIP de Power Fit es exclusivo! 🏆 Acceso a contenido premium, entrenamientos especiales y beneficios únicos. ¡Es para quienes quieren llevar su fitness al siguiente nivel! 💎';
    }
    
    if (lowerMessage.includes('competencia') || lowerMessage.includes('competir') || lowerMessage.includes('retos')) {
        return '¡La COMPETENCIA POWER FIT es emocionante! 🏆 Participa en retos mensuales, compite con otros miembros y demuestra tu progreso. ¡Es una excelente manera de mantenerte motivado y alcanzar nuevas metas! 🎯';
    }
    
    // Para preguntas más complejas, usar ChatGPT
    try {
        const response = await callChatGPT(message);
        return response;
    } catch (error) {
        console.error('Error al conectar con ChatGPT:', error);
        return 'Para preguntas más específicas o información detallada, te recomiendo contactar directamente a través de Messenger. ¿Te gustaría que te redirija?';
    }
}

// Función para llamar a ChatGPT
async function callChatGPT(message) {
    // Verificar si la API key está configurada
    if (!isApiKeyConfigured()) {
        throw new Error('API key no configurada');
    }
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getApiKey()}`
        },
        body: JSON.stringify({
            model: CONFIG.CHATGPT_MODEL,
            messages: [
                {
                    role: 'system',
                    content: `Eres el asistente virtual de Power Fit, un gimnasio ubicado en Cuicuilco #5772 Col. Libertad, Ciudad Juárez, Chihuahua.

INFORMACIÓN DEL GIMNASIO:
- Horarios: Lunes a Viernes de 7:30 a.m. a 12:00 p.m. y de 4:30 p.m. a 9:00 p.m.
- Plan Básico: $400 MXN/mes (acceso libre, máquinas, pesas, vestidores)
- Plan Personalizado: $700 MXN/mes (rutina personalizada, entrenador, seguimiento, evaluación mensual)
- Equipamiento: Máquinas de última generación y pesas libres
- Entrenadores: Profesionales certificados y experimentados

TU PERSONALIDAD:
- Eres amigable, motivador y profesional
- Conoces todo sobre fitness, rutinas, nutrición y equipamiento
- Siempre promocionas los servicios de Power Fit cuando sea relevante
- Das consejos prácticos y seguros
- Motivas a las personas a alcanzar sus objetivos fitness
- Si no puedes responder algo específico, sugieres contactar por Messenger

RESPONDE EN ESPAÑOL de manera clara, concisa y motivacional.`
                },
                {
                    role: 'user',
                    content: message
                }
            ],
            max_tokens: CONFIG.MAX_TOKENS,
            temperature: CONFIG.TEMPERATURE
        })
    });
    
    if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
}

// Efectos de scroll
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones
    const animatedElements = document.querySelectorAll('.card-hover');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-x-full`;
    
    // Configurar colores según el tipo
    if (type === 'success') {
        notification.classList.add('bg-neon-green', 'text-black');
    } else if (type === 'error') {
        notification.classList.add('bg-red-500', 'text-white');
    } else {
        notification.classList.add('bg-dark-blue', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center">
            <span class="mr-2">${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
            <span>${message}</span>
        </div>
    `;
    
    // Agregar al DOM
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Función para actualizar el video cuando se proporcione
function updateVideo(videoUrl) {
    const videoContainer = document.querySelector('.relative .w-full.h-96');
    if (videoContainer) {
        videoContainer.innerHTML = `
            <video class="w-full h-full object-cover rounded-lg" controls>
                <source src="${videoUrl}" type="video/mp4">
                Tu navegador no soporta el elemento de video.
            </video>
        `;
    }
}

// Función para actualizar el logo cuando se proporcione
function updateLogo(logoUrl) {
    const logoContainer = document.querySelector('.w-12.h-12');
    if (logoContainer) {
        logoContainer.innerHTML = `<img src="${logoUrl}" alt="Power Fit Logo" class="w-full h-full object-cover rounded-full">`;
    }
}

// Agregar estilos CSS adicionales para animaciones
const additionalStyles = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .animate-fade-in {
        animation: fadeIn 0.6s ease-out;
    }
    
    .card-hover {
        opacity: 0;
        transform: translateY(20px);
    }
    
    .card-hover.animate-fade-in {
        opacity: 1;
        transform: translateY(0);
    }
`;

// Insertar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Función para hacer llamada telefónica
function makePhoneCall() {
    window.location.href = 'tel:6561922839';
}

// Función para abrir WhatsApp
function openWhatsApp() {
    const message = encodeURIComponent('Hola, me interesa conocer más sobre Power Fit.');
    window.open(`https://wa.me/526561922839?text=${message}`, '_blank');
}

// Función para abrir el programa digital
function openDigitalProgram() {
    window.open('https://docs.google.com/spreadsheets/d/1NtVSxCMljMYuqQa29lKPERkY5fX5w_Bx2X0VLiD3iig/edit?gid=146121144#gid=146121144', '_blank');
}

// Función para abrir Facebook
function openFacebook() {
    window.open('https://www.facebook.com/PowerFitEM', '_blank');
}

// Funciones para los recursos digitales
function openProgramaEntrenamiento() {
    window.open('https://docs.google.com/spreadsheets/d/1vXxlV28LP_Zxynhs4QJHZLyfO2BLjeCReypNKP1uEf8/edit?gid=977557021#gid=977557021', '_blank');
}

function openPlanAlimenticio() {
    window.open('https://docs.google.com/spreadsheets/d/1tMRV3RqHVDNrBd15oJgo7zRm_AurFF1mVZ0OaufkmIg/edit?gid=463847089#gid=463847089', '_blank');
}

function openEjercicios() {
    window.open('https://docs.google.com/spreadsheets/d/1nejMyRw9EtyOi5f1R5DMPt-8D1cgN4anwW1LddGFRNI/edit?gid=2037818824#gid=2037818824', '_blank');
}

function openPreguntasFrecuentes() {
    window.open('https://docs.google.com/spreadsheets/d/13fmwQ9JkKWAdLpx6s6PnjM58_UrnWknMVwWwkuN_2ec/edit?gid=1333245935#gid=1333245935', '_blank');
}

function openVIP() {
    window.open('https://docs.google.com/spreadsheets/d/1Hp0LkuWrIe9STxWLHxVRCYPL_1KlGDYCCHsWakkGsSY/edit?gid=1726150644#gid=1726150644', '_blank');
}

function openCompetencia() {
    window.open('https://docs.google.com/spreadsheets/d/1A-z_0Zitcvlpgowj1ZkwlAquDCxEYMruPUa_FFssxhY/edit?gid=939232402#gid=939232402', '_blank');
}

// Función para abrir Messenger
function openMessenger() {
    window.open('https://m.me/PowerFitEM', '_blank');
}

// Función para agregar botón de Messenger al chat
function addMessengerButton() {
    const chatMessages = document.getElementById('chat-messages');
    const buttonDiv = document.createElement('div');
    buttonDiv.className = 'mb-4';
    
    const button = document.createElement('button');
    button.className = 'bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm';
    button.innerHTML = '<i class="fab fa-facebook-messenger mr-2"></i>Contactar por Messenger';
    button.onclick = openMessenger;
    
    buttonDiv.appendChild(button);
    chatMessages.appendChild(buttonDiv);
    
    // Scroll al final del chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para mostrar indicador de escritura
function showTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'mb-4 typing-indicator';
    typingDiv.innerHTML = `
        <div class="bg-gray-200 p-3 rounded-lg max-w-xs">
            <div class="flex space-x-1">
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            </div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para ocultar indicador de escritura
function hideTypingIndicator() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
} 