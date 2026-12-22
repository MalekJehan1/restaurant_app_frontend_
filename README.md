# 🍽️ Restaurant App — Front-end

Interface web em **React** para o sistema de restaurante: gerencie categorias, produtos e pedidos consumindo a [API do back-end](https://github.com/MalekJehan1/restaurant_app_backend_).

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?logo=axios&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?logo=pwa&logoColor=white)

## ✨ Funcionalidades

- 🗂️ Cadastro e listagem de **categorias**
- 🍔 Cadastro e listagem de **produtos** por categoria
- 🧾 Criação e acompanhamento de **pedidos**
- 📱 Funciona como **PWA**, com service worker

## 🏗️ Estrutura

```
src/
├── components/
│   ├── Categories.js
│   ├── Products.js
│   └── Orders.js
├── api.js        # Cliente Axios da API
└── App.js
```

## 🚀 Como rodar

```bash
npm install

# Crie um .env apontando para a API:
# REACT_APP_API_URL=http://localhost:4000

npm start
```
