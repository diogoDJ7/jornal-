# Jornal Online

Um sistema simples de jornal web com modo administrador e modo usuário, desenvolvido em HTML, CSS e JavaScript puro.

## Funcionalidades

### Modo Usuário
- Visualização de notícias em ordem cronológica
- Layout responsivo para diferentes tamanhos de tela
- Design limpo e simples
- Navegação intuitiva

### Modo Administrador
- Sistema de login seguro
- Adicionar novas notícias
- Editar notícias existentes
- Excluir notícias
- Suporte a imagens (Base64)
- Interface administrativa intuitiva

## Como usar

### Acessando o Jornal
1. Abra o arquivo `index.html` em um navegador web
2. Navegue pelas notícias na página principal

### Acessando a Área Administrativa
1. Clique no link "Admin" no menu superior
2. Use as seguintes credenciais:
   - **Usuário:** admin
   - **Senha:** 123456
3. Após o login, você terá acesso ao painel administrativo

### Gerenciando Notícias
- **Adicionar:** Preencha o formulário com título, conteúdo e imagem (opcional) e clique em "Salvar Notícia"
- **Editar:** Clique no botão "Editar" ao lado da notícia desejada
- **Excluir:** Clique no botão "Excluir" ao lado da notícia desejada

## Estrutura do Projeto

```
jornal/
├── index.html          # Página principal (modo usuário)
├── admin.html          # Página administrativa
├── css/
│   └── style.css       # Estilos do site
├── js/
│   ├── script.js       # JavaScript do modo usuário
│   └── admin.js        # JavaScript do modo administrador
└── README.md           # Este arquivo
```

## Tecnologias Utilizadas

- **HTML5:** Estrutura das páginas
- **CSS3:** Estilização e responsividade
- **JavaScript:** Funcionalidades interativas
- **LocalStorage:** Armazenamento das notícias no navegador

## Características Técnicas

- **Responsivo:** Funciona em desktop, tablet e mobile
- **Armazenamento Local:** As notícias são salvas no localStorage do navegador
- **Design Simples:** Interface limpa e fácil de usar
- **Sem Dependências:** Não requer bibliotecas externas
- **Compatibilidade:** Funciona em navegadores modernos

## Notas Importantes

- As notícias são armazenadas localmente no navegador
- Para usar em produção, considere implementar um backend real
- As credenciais de admin são apenas para demonstração
- O sistema inclui notícias de exemplo para facilitar os testes

## Personalização

Para personalizar o jornal:

1. **Cores e Estilo:** Edite o arquivo `css/style.css`
2. **Credenciais de Admin:** Modifique as credenciais no arquivo `js/admin.js`
3. **Notícias de Exemplo:** Altere as notícias iniciais no arquivo `js/script.js`

## Suporte

Este é um projeto de demonstração. Para uso em produção, recomenda-se:
- Implementar um backend real com banco de dados
- Adicionar sistema de autenticação mais robusto
- Implementar upload de imagens real
- Adicionar validações mais rigorosas

