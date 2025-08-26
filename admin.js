// Script para o modo administrador do jornal
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    setupEventListeners();
});

let currentEditingId = null;

// Configurar event listeners
function setupEventListeners() {
    const loginForm = document.getElementById('login-form');
    const newsForm = document.getElementById('news-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (newsForm) {
        newsForm.addEventListener('submit', handleNewsSubmit);
    }
}

// Verificar autenticação do admin
function checkAdminAuth() {
    const isLoggedIn = sessionStorage.getItem('admin_logged_in');
    const loginSection = document.getElementById('admin-login');
    const adminPanel = document.getElementById('admin-panel');
    
    if (isLoggedIn === 'true') {
        loginSection.style.display = 'none';
        adminPanel.style.display = 'block';
        loadAdminNews();
    } else {
        loginSection.style.display = 'block';
        adminPanel.style.display = 'none';
    }
}

// Manipular login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Credenciais simples para demonstração
    if (username === 'admin' && password === '123456') {
        sessionStorage.setItem('admin_logged_in', 'true');
        checkAdminAuth();
        showMessage('Login realizado com sucesso!', 'success');
    } else {
        showMessage('Usuário ou senha incorretos!', 'error');
    }
}

// Manipular envio do formulário de notícias
function handleNewsSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('news-title').value.trim();
    const content = document.getElementById('news-content').value.trim();
    const image = document.getElementById('news-image').value.trim();
    
    if (!title || !content) {
        showMessage('Título e conteúdo são obrigatórios!', 'error');
        return;
    }
    
    const news = getNewsFromStorage();
    
    if (currentEditingId) {
        // Editando notícia existente
        const index = news.findIndex(item => item.id === currentEditingId);
        if (index !== -1) {
            news[index] = {
                ...news[index],
                title: title,
                content: content,
                image: image,
                date: new Date().toISOString()
            };
            showMessage('Notícia atualizada com sucesso!', 'success');
        }
        currentEditingId = null;
    } else {
        // Adicionando nova notícia
        const newNews = {
            id: Date.now(),
            title: title,
            content: content,
            image: image,
            date: new Date().toISOString()
        };
        news.unshift(newNews); // Adiciona no início da lista
        showMessage('Notícia adicionada com sucesso!', 'success');
    }
    
    saveNewsToStorage(news);
    clearNewsForm();
    loadAdminNews();
}

// Carregar notícias na área administrativa
function loadAdminNews() {
    const newsList = document.getElementById('news-list');
    const news = getNewsFromStorage();
    
    if (news.length === 0) {
        newsList.innerHTML = '<li>Nenhuma notícia cadastrada.</li>';
        return;
    }
    
    newsList.innerHTML = '';
    
    news.forEach(function(item) {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="news-admin-item">
                <div>
                    <strong>${item.title}</strong><br>
                    <small>${formatDate(item.date)}</small>
                </div>
                <div class="news-admin-actions">
                    <button class="btn-edit" onclick="editNews(${item.id})">Editar</button>
                    <button class="btn-delete" onclick="deleteNews(${item.id})">Excluir</button>
                </div>
            </div>
        `;
        newsList.appendChild(li);
    });
}

// Editar notícia
function editNews(id) {
    const news = getNewsFromStorage();
    const newsItem = news.find(item => item.id === id);
    
    if (newsItem) {
        document.getElementById('news-title').value = newsItem.title;
        document.getElementById('news-content').value = newsItem.content;
        document.getElementById('news-image').value = newsItem.image || '';
        document.getElementById('news-id').value = id;
        
        currentEditingId = id;
        
        // Alterar texto do botão
        const submitButton = document.querySelector('#news-form button[type="submit"]');
        submitButton.textContent = 'Atualizar Notícia';
        
        // Scroll para o formulário
        document.getElementById('news-form').scrollIntoView({ behavior: 'smooth' });
    }
}

// Excluir notícia
function deleteNews(id) {
    if (confirm('Tem certeza que deseja excluir esta notícia?')) {
        let news = getNewsFromStorage();
        news = news.filter(item => item.id !== id);
        saveNewsToStorage(news);
        loadAdminNews();
        showMessage('Notícia excluída com sucesso!', 'success');
    }
}

// Limpar formulário de notícias
function clearNewsForm() {
    document.getElementById('news-form').reset();
    document.getElementById('news-id').value = '';
    currentEditingId = null;
    
    // Restaurar texto do botão
    const submitButton = document.querySelector('#news-form button[type="submit"]');
    submitButton.textContent = 'Salvar Notícia';
}

// Mostrar mensagem
function showMessage(message, type) {
    // Remove mensagens anteriores
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        padding: 10px;
        margin: 10px 0;
        border-radius: 3px;
        ${type === 'success' ? 'background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb;' : 'background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;'}
    `;
    
    // Inserir mensagem no topo do painel admin
    const adminPanel = document.getElementById('admin-panel');
    adminPanel.insertBefore(messageDiv, adminPanel.firstChild);
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Função para formatar data
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR') + ' às ' + date.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'});
}

// Função para obter notícias do localStorage
function getNewsFromStorage() {
    const news = localStorage.getItem('jornal_news');
    return news ? JSON.parse(news) : [];
}

// Função para salvar notícias no localStorage
function saveNewsToStorage(news) {
    localStorage.setItem('jornal_news', JSON.stringify(news));
}

// Função para logout (pode ser chamada de um botão se necessário)
function logout() {
    sessionStorage.removeItem('admin_logged_in');
    location.reload();
}

