// Funcionalidad del chatbot
document.addEventListener('DOMContentLoaded', function() {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatbot = document.getElementById('close-chatbot');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInput = document.getElementById('chatbot-input');
    const sendMessage = document.getElementById('send-message');
    
    // Toggle del chatbot
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', function() {
            chatbotContainer.classList.toggle('active');
        });
    }
    
    // Cerrar chatbot
    if (closeChatbot) {
        closeChatbot.addEventListener('click', function() {
            chatbotContainer.classList.remove('active');
        });
    }
    
    // Enviar mensaje
    function sendUserMessage() {
        const message = chatbotInput.value.trim();
        
        if (message === '') return;
        
        // Agregar mensaje del usuario
        addMessage(message, 'user');
        chatbotInput.value = '';
        
        // Simular respuesta del bot después de un breve retraso
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            addMessage(botResponse, 'bot');
        }, 1000);
    }
    
    // Enviar mensaje al presionar Enter
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendUserMessage();
            }
        });
    }
    
    // Enviar mensaje al hacer clic en el botón
    if (sendMessage) {
        sendMessage.addEventListener('click', sendUserMessage);
    }
    
    // Agregar mensaje al chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageText = document.createElement('p');
        messageText.textContent = text;
        messageDiv.appendChild(messageText);
        
        chatbotMessages.appendChild(messageDiv);
        
        // Scroll al final
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Generar respuesta del bot
    function generateBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.includes('hola') || lowerMessage.includes('buenos días') || lowerMessage.includes('buenas tardes')) {
            return '¡Hola! Soy tu asistente de Chulita Joyería. ¿En qué puedo ayudarte? Puedes preguntarme sobre nuestros productos, precios o proceso de compra.';
        } else if (lowerMessage.includes('precio') || lowerMessage.includes('cuánto cuesta') || lowerMessage.includes('costó')) {
            return 'Nuestros precios varían según el tipo de joya y los materiales. Los collares van desde $199 hasta $899, las pulseras desde $149, los anillos desde $299 y los aretes desde $99. ¿Te interesa algún producto en específico?';
        } else if (lowerMessage.includes('material') || lowerMessage.includes('oro') || lowerMessage.includes('plata') || lowerMessage.includes('diamante')) {
            return 'Trabajamos con materiales de alta calidad: oro de 18k, plata esterlina, diamantes certificados y perlas naturales. Todas nuestras piezas tienen garantía de autenticidad.';
        } else if (lowerMessage.includes('envío') || lowerMessage.includes('entrega') || lowerMessage.includes('enviar')) {
            return 'Realizamos envíos a toda la República Mexicana. El tiempo de entrega es de 3-5 días hábiles. Envío gratis en compras mayores a $500.';
        } else if (lowerMessage.includes('garantía') || lowerMessage.includes('devolución') || lowerMessage.includes('cambio')) {
            return 'Ofrecemos 30 días para cambios y devoluciones. Todas nuestras piezas tienen garantía contra defectos de fabricación.';
        } else if (lowerMessage.includes('catálogo') || lowerMessage.includes('productos') || lowerMessage.includes('joyas')) {
            return 'Tenemos una amplia variedad de productos: collares, pulseras, anillos, aretes y sets completos. Puedes ver nuestro catálogo completo en la sección correspondiente.';
        } else if (lowerMessage.includes('contacto') || lowerMessage.includes('teléfono') || lowerMessage.includes('email')) {
            return 'Puedes contactarnos al +52 55 1234 5678 o escribirnos a hola@chulita.com. Nuestro horario de atención es de lunes a viernes de 9:00 a 18:00 hrs.';
        } else if (lowerMessage.includes('bisutería') || lowerMessage.includes('moderno') || lowerMessage.includes('colorido')) {
            return '¡Nuestra colección de bisutería es perfecta para looks casuales y divertidos! Tenemos piezas únicas y coloridas que expresan tu personalidad.';
        } else {
            return 'Gracias por tu mensaje. ¿Podrías ser más específico para poder ayudarte mejor? Puedo asistirte con información sobre productos, precios, envíos o garantías.';
        }
    }
    
    // Respuestas rápidas
    const quickReplies = [
        '¿Cuáles son sus precios?',
        '¿Qué materiales usan?',
        '¿Hacen envíos?',
        '¿Tienen garantía?',
        '¿Tienen bisutería?'
    ];
    
    // Agregar respuestas rápidas al mensaje inicial del bot
    setTimeout(() => {
        const quickRepliesContainer = document.createElement('div');
        quickRepliesContainer.className = 'quick-replies';
        
        quickReplies.forEach(reply => {
            const quickReply = document.createElement('div');
            quickReply.className = 'quick-reply';
            quickReply.textContent = reply;
            quickReply.addEventListener('click', function() {
                addMessage(reply, 'user');
                
                setTimeout(() => {
                    const botResponse = generateBotResponse(reply);
                    addMessage(botResponse, 'bot');
                }, 1000);
            });
            
            quickRepliesContainer.appendChild(quickReply);
        });
        
        const lastBotMessage = document.querySelector('.bot-message:last-child');
        if (lastBotMessage) {
            lastBotMessage.appendChild(quickRepliesContainer);
        }
    }, 1500);
});