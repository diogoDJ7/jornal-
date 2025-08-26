// Script para o modo usuário do jornal
document.addEventListener('DOMContentLoaded', function() {
    loadNews();
});

// Função para carregar notícias do localStorage
function loadNews() {
    const newsContainer = document.getElementById('news-container');
    const news = getNewsFromStorage();
    
    if (news.length === 0) {
        newsContainer.innerHTML = '<p>Nenhuma notícia disponível no momento.</p>';
        return;
    }
    
    newsContainer.innerHTML = '';
    
    news.forEach(function(item) {
        const newsItem = createNewsElement(item);
        newsContainer.appendChild(newsItem);
    });
}

// Função para criar elemento de notícia
function createNewsElement(newsItem) {
    const div = document.createElement('div');
    div.className = 'news-item';
    
    let imageHtml = '';
    if (newsItem.image && newsItem.image.trim() !== '') {
        imageHtml = `<img src="${newsItem.image}" alt="Imagem da notícia">`;
    }
    
    div.innerHTML = `
        <h3>${newsItem.title}</h3>
        ${imageHtml}
        <p>${newsItem.content}</p>
        <div class="news-date">Publicado em: ${formatDate(newsItem.date)}</div>
    `;
    
    return div;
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

// Inicializar com algumas notícias de exemplo se não houver nenhuma
function initializeExampleNews() {
    const existingNews = getNewsFromStorage();
    if (existingNews.length === 0) {
        const exampleNews = [
            {
                id: 1,
                title: 'Bem-vindos ao Jornal Online',
                content: 'Este é o primeiro artigo do nosso jornal online. Aqui você encontrará as últimas notícias e informações importantes. Use a área administrativa para adicionar, editar e gerenciar as notícias.',
                image: '',
                date: new Date().toISOString()
            },
            {
                id: 2,
                title: 'Como usar o sistema',
                content: 'Para acessar a área administrativa, clique no link "Admin" no menu superior. Use as credenciais: usuário "admin" e senha "123456". Na área administrativa você pode adicionar novas notícias, editar as existentes e excluir notícias antigas.',
                image: '',
                date: new Date(Date.now() - 3600000).toISOString() // 1 hora atrás
            }
        ];
        saveNewsToStorage(exampleNews);
        loadNews();
    }
}

// Inicializar notícias de exemplo
initializeExampleNews();

