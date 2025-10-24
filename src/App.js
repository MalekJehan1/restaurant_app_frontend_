import React, { useState } from 'react';
import Categories from './components/Categories';
import Products from './components/Products';
import Orders from './components/Orders';

function App() {
  const [page, setPage] = useState('categories');

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">Restaurante do seu Zé</a>
          <div>
            <button className="btn btn-outline-light me-2" onClick={() => setPage('categories')}>Categorias</button>
            <button className="btn btn-outline-light me-2" onClick={() => setPage('products')}>Produtos</button>
            <button className="btn btn-outline-light" onClick={() => setPage('orders')}>Pedidos</button>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        {page === 'categories' && <Categories />}
        {page === 'products' && <Products />}
        {page === 'orders' && <Orders />}
      </div>
    </div>
  );
}

export default App;
