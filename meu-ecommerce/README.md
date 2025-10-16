# Projeto: Loja Online (Front-end)
Este projeto é uma implementação de um ecommerce. Trata-se de uma aplicação front-end que consome a FakeStoreAPI para autenticação e operações CRUD.

## Estrutura
- index.html - página de login
- home.html - listagem pública de produtos com modal de detalhes
- admin.html - área administrativa com CRUD de produtos
- css/style.css - estilo
- js/auth.js - funções de autenticação e proteção de rotas
- js/login.js - lógica da tela de login
- js/home.js - lógica da home e modal de detalhes
- js/admin.js - lógica administrativa (CRUD)

## Como usar (passo a passo)
1. Extraia o conteúdo do ZIP para uma pasta acessível pelo seu navegador.
2. Abra `index.html` no navegador (duplo clique).
3. Faça login com um usuário de teste. Exemplo: `johnd` / `m38rmF$`.
4. Após o login você será redirecionada para `home.html` onde verá os produtos carregados da FakeStoreAPI.
5. No menu há um link para `Admin`. Usuários não logados são redirecionados automaticamente para `index.html`.
6. Na tela Admin você pode:
   - Adicionar produto: clique em "Adicionar Novo Produto" e preencha o formulário.
   - Editar: clique em "Editar" para carregar dados no formulário e alterar.
   - Deletar: apenas o usuário `johnd` pode deletar; para outros usuários a ação é bloqueada pelo script.
7. Todas as ações (POST/PUT/DELETE) usam diretamente a FakeStoreAPI, e a tabela é atualizada dinamicamente sem recarregar a página.

## Observações técnicas
- A FakeStoreAPI é pública e usada apenas para fins didáticos. Algumas operações (POST/PUT/DELETE) são simuladas pela API (podem retornar dados estáticos).
- O código foi escrito em JavaScript puro (vanilla) e utiliza `fetch` com `async/await`.
- Se quiser hospedar, basta colocar os arquivos em um servidor estático (GitHub Pages, Netlify, Vercel etc.).

