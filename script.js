const aiKnowledge = [
    {
        keywords: ['calculadora', 'calc', 'soma', 'matemática'],
        response: 'Claro! Fazer uma calculadora é o **"Olá, Mundo!"** dos projetos interativos. 🌟\n\nPara mostrar como é legal, eu criei uma mini-calculadora funcional em HTML e JavaScript bem aqui no nosso chat! Faça um teste:\n\n<div class="mini-calc">\n    <input type="number" id="calc-num1" placeholder="Nº 1">\n    <select id="calc-op">\n        <option value="+">+</option>\n        <option value="-">-</option>\n        <option value="*">*</option>\n        <option value="/">/</option>\n    </select>\n    <input type="number" id="calc-num2" placeholder="Nº 2">\n    <button onclick="window.calcularMini()">=</button>\n    <div id="calc-result">Resultado</div>\n</div>\n\nNos bastidores, existem 3 coisas principais acontecendo para isso funcionar:\n1. O **HTML** cria as caixas de texto `input`, os botões `button` e a lista suspensa `select`.\n2. O **CSS** deixa tudo bonitinho, alinhado e com cor.\n3. O **JavaScript** diz: "Quando clicar no botão =, pegue os valores das duas caixas de texto e faça a matemática baseada no sinal"\n\nQual dessas partes (HTML, CSS ou JavaScript) você quer que eu te ensine primeiro para construirmos uma do zero?'
    },
    {
        keywords: ['javascript', 'js', 'variável', 'variavel'],
        response: 'Em **JavaScript**, você declara uma variável de três formas principais: `let`, `const` e (antigamente) `var`.\n\nPara iniciantes, a regra de ouro é:\n- Use **`const`** quando o valor nunca vai mudar.\n- Use **`let`** quando você sabe que o valor vai mudar (ex: num contador de loop).\n\n```javascript\nconst nome = "Maria"; // Não pode ser alterado depois\nlet idade = 25; // Pode ser alterado\nidade = 26; // Funciona!\n```\n\nFicou alguma dúvida sobre quando usar cada um?'
    },
    {
        keywords: ['python', 'loop', 'for'],
        response: 'Em **Python**, o `for` loop é super fácil de ler! Ele é usado para percorrer listas ou até mesmo fazer contagens.\n\nOlha um exemplo clássico para imprimir os números de 0 a 4:\n\n```python\nfor i in range(5):\n    print(i)\n```\n\nIsso literalmente significa: "Para cada número num intervalo de 5 (do 0 ao 4), imprima o número na tela". O Python usa **indentação** (espaços) para saber o que está dentro do loop. Legal né? O que você quer tentar fazer com o Python agora?'
    },
    {
        keywords: ['sql', 'join', 'select', 'banco de dados'],
        response: 'Em **SQL**, um `JOIN` serve para "juntar" os dados de duas tabelas diferentes baseando-se em uma coluna que elas têm em comum.\n\nImagine que você tem uma tabela `Usuarios` e uma tabela `Pedidos`:\n\n```sql\nSELECT Usuarios.Nome, Pedidos.Produto\nFROM Usuarios\nINNER JOIN Pedidos \nON Usuarios.ID = Pedidos.UsuarioID;\n```\n\nIsso pega o Nome do usuário e o Produto que ele pediu, juntando as linhas onde o ID do usuário bate com o ID salvo no pedido. É muito útil quando seus dados estão espalhados em várias tabelas!'
    },
    {
        keywords: ['java', 'python', 'diferença', 'diferenca'],
        response: 'A diferença entre **Java** e **Python** é gritante na sintaxe e filosofia:\n\n1. **Python** é focado em legibilidade ("zen"). Não usa ponto-e-vírgula `;` nem chaves `{}`.\n2. **Java** é fortemente tipado e focado em orientação a objetos clássica. Exige mais "código boilerplate" (código padrão).\n\nExemplo - Imprimir na tela:\n\n**Python:**\n```python\nprint("Olá, Mundo!")\n```\n\n**Java:**\n```java\nclass Principal {\n    public static void main(String[] args) {\n        System.out.println("Olá, Mundo!");\n    }\n}\n```\nQual das duas parece mais amigável para você começar?'
    },
    {
        keywords: ['olá', 'ola', 'oi', 'bom dia', 'boa tarde', 'boa noite', 'ajuda', 'iniciante'],
        response: 'Olá! Sou seu assistente de programação. Estou pronto para te ajudar a dar seus primeiros passos com **JavaScript, Python, Java e SQL**.\n\nVocê pode me pedir para:\n- Explicar conceitos.\n- Analisar um erro de código.\n- Dar dicas em alguma linguagem específica.\n\nO que vamos aprender hoje?'
    }
];

const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatContainer = document.getElementById('chatContainer');
const messagesWrapper = document.getElementById('messagesWrapper');
const welcomeScreen = document.getElementById('welcomeScreen');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
const recentChatsList = document.querySelector('.recent-chats ul');

// ---- Chat History State ----
let chats = [];
let currentChatId = null;

function createNewChat() {
    currentChatId = Date.now().toString();
    chats.push({
        id: currentChatId,
        title: 'Nova Conversa',
        messages: []
    });
}

function renderSidebar() {
    if (!recentChatsList) return;
    recentChatsList.innerHTML = '';
    
    // Mostrando os mais recentes no topo
    const reversed = [...chats].reverse();
    
    for (const chat of reversed) {
        if (chat.messages.length === 0) continue; 
        
        const li = document.createElement('li');
        const safeTitle = chat.title.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        li.innerHTML = `<span class="material-symbols-outlined">chat_bubble</span> ${safeTitle}`;
        
        if (chat.id === currentChatId) {
            li.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            li.style.color = 'var(--text-primary)';
        }
        
        li.onclick = () => loadChat(chat.id);
        recentChatsList.appendChild(li);
    }
}

function loadChat(id) {
    currentChatId = id;
    const chat = chats.find(c => c.id === id);
    if (!chat) return;
    
    if (welcomeScreen) welcomeScreen.style.display = 'none';
    if (messagesWrapper) {
        messagesWrapper.innerHTML = '';
        messagesWrapper.style.display = 'flex';
    }
    
    chat.messages.forEach(msg => {
        addMessageDOM(msg.text, msg.sender);
    });
    
    renderSidebar();
    
    if (window.innerWidth <= 768 && sidebar) {
        sidebar.classList.remove('active');
    }
}
// ----------------------------

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

const newChatBtn = document.querySelector('.new-chat-btn');
if (newChatBtn) {
    newChatBtn.addEventListener('click', () => {
        currentChatId = null;
        if (messagesWrapper) {
            messagesWrapper.innerHTML = '';
            messagesWrapper.style.display = 'none';
        }
        if (welcomeScreen) {
            welcomeScreen.style.display = 'block';
            welcomeScreen.style.animation = 'none';
            welcomeScreen.offsetHeight; 
            welcomeScreen.style.animation = null; 
        }
        if (chatInput) {
            chatInput.value = '';
            chatInput.style.height = 'auto';
            chatInput.focus();
        }
        if (sendBtn) sendBtn.disabled = true;
        renderSidebar(); 
        if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.remove('active');
        }
    });
}

const attachBtn = document.querySelector('button[title="Anexar código"]');
if (attachBtn) {
    attachBtn.addEventListener('click', () => {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.onchange = (e) => {
            if (e.target.files && e.target.files.length > 0) {
                const fileName = e.target.files[0].name;
                if (chatInput) {
                    const separator = chatInput.value ? ' ' : '';
                    chatInput.value += `${separator}[Anexo: ${fileName}]`;
                    chatInput.style.height = 'auto';
                    chatInput.style.height = (chatInput.scrollHeight) + 'px';
                    chatInput.focus();
                    if (sendBtn) sendBtn.disabled = false;
                }
            }
        };
        fileInput.click();
    });
}

if (chatInput) {
    chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if(this.value.trim() === '') {
            sendBtn.disabled = true;
        } else {
            sendBtn.disabled = false;
        }
    });

    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if(chatInput.value.trim() !== '') {
                handleSend();
            }
        }
    });
}

window.setInputValue = function(text) {
    if(chatInput) {
        chatInput.value = text;
        chatInput.focus();
        if(sendBtn) sendBtn.disabled = false;
        handleSend();
    }
};

if (sendBtn) {
    sendBtn.addEventListener('click', () => {
        if(chatInput && chatInput.value.trim() !== '') {
            handleSend();
        }
    });
}

function handleSend() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (!text) return;

    if (welcomeScreen) welcomeScreen.style.display = 'none';
    if (messagesWrapper) {
        if (messagesWrapper.style.display !== 'flex') {
            messagesWrapper.style.display = 'flex';
        }
    }

    addMessageState(text, 'user');

    chatInput.value = '';
    chatInput.style.height = 'auto';
    if (sendBtn) sendBtn.disabled = true;

    const typingId = showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator(typingId);
        const response = generateResponse(text);
        addMessageState(response, 'ai');
    }, 1500);
}

function generateResponse(userText) {
    const textLower = userText.toLowerCase();
    for (const item of aiKnowledge) {
        if (item.keywords.some(kw => textLower.includes(kw))) {
            return formatMarkdown(item.response);
        }
    }
    return formatMarkdown('Excelente pergunta! Como uma IA assistente focada em iniciantes, percebo que você tocou em um ponto interessante.\n\nSe estivermos falando de **Código em Geral**, lembre-se que a prática leva à perfeição. Qual linguagem (Python, JS, Java, SQL) você está estudando neste momento para que eu possa dar uma resposta mais direcionada à essa tecnologia?');
}

function formatMarkdown(text) {
    if (!text) return '';
    let formatted = text;
    // Bold
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Code blocks
    formatted = formatted.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
    
    // Inline Code
    formatted = formatted.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Simple line breaks
    formatted = formatted.replace(/\n\n/g, '</p><p>');
    
    return '<p>' + formatted + '</p>';
}

function addMessageState(text, sender) {
    if (!currentChatId) {
        createNewChat();
    }
    
    let chat = chats.find(c => c.id === currentChatId);
    if (!chat) return;
    
    // Garante que o titulo pega a primeira mensagem do usuário se ainda for padrão
    if (chat.title === 'Nova Conversa' && sender === 'user') {
        chat.title = text.length > 25 ? text.substring(0, 25) + '...' : text;
    }
    
    chat.messages.push({ text, sender });
    renderSidebar();
    addMessageDOM(text, sender);
}

function addMessageDOM(text, sender) {
    if (!messagesWrapper) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;

    if (sender === 'ai') {
        msgDiv.innerHTML = `
            <div class="ai-avatar">
                <span class="material-symbols-outlined">temp_preferences_custom</span>
            </div>
            <div class="msg-content">${text}</div>
        `;
    } else {
        msgDiv.innerHTML = `
            <div class="msg-content"><p>${text}</p></div>
        `;
    }

    messagesWrapper.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showTypingIndicator() {
    if (!messagesWrapper) return '';
    const id = 'typing-' + Date.now();
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ai';
    msgDiv.id = id;
    
    msgDiv.innerHTML = `
        <div class="ai-avatar">
            <span class="material-symbols-outlined">temp_preferences_custom</span>
        </div>
        <div class="msg-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    messagesWrapper.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    return id;
}

function removeTypingIndicator(id) {
    if (!id) return;
    const element = document.getElementById(id);
    if (element) {
        element.remove();
    }
}

const settingsBtn = document.querySelector('.settings-btn');
if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            settingsBtn.innerHTML = '<span class="material-symbols-outlined">light_mode</span> Modo Escuro';
        } else {
            settingsBtn.innerHTML = '<span class="material-symbols-outlined">settings</span> Configurações (Modo Claro)';
        }
    });
    // Set initial text hook
    settingsBtn.innerHTML = '<span class="material-symbols-outlined">settings</span> Configurações (Modo Claro)';
}

window.calcularMini = function() {
    const el1 = document.getElementById('calc-num1');
    const el2 = document.getElementById('calc-num2');
    const elOp = document.getElementById('calc-op');
    const resEl = document.getElementById('calc-result');
    
    if (!el1 || !el2 || !elOp || !resEl) return;
    
    const num1 = parseFloat(el1.value);
    const num2 = parseFloat(el2.value);
    const op = elOp.value;
    
    if (isNaN(num1) || isNaN(num2)) {
        resEl.textContent = "Oops! Digite";
        return;
    }
    
    let res = 0;
    if (op === '+') res = num1 + num2;
    else if (op === '-') res = num1 - num2;
    else if (op === '*') res = num1 * num2;
    else if (op === '/') res = num1 / num2;
    
    if (op === '/' && num2 === 0) res = 'Div zero!';
    
    resEl.textContent = Number.isInteger(res) ? res : Number(res).toFixed(2);
}

// Intercepta e limpa os chats "hardcoded" pra usar os reais da memória 
if (recentChatsList) {
    recentChatsList.innerHTML = '';
}
