# Nike Backend (simples)

Passos para usar localmente:

1. Instalar dependências:

```bash
cd backend
npm install
```

2. Inicializar banco (cria schema + seeds):

```bash
npm run init-db
```

3. Rodar servidor:

```bash
npm start
```

APIs disponíveis:
- `GET /api/products` — lista produtos
- `GET /api/products/:id` — detalhes de um produto
- `GET /api/categories` — lista categorias
- `GET /api/health` — checagem simples

O servidor também serve os arquivos estáticos da pasta `Index` na raiz do projeto.
