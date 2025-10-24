import React, { useState, useEffect } from 'react';
import api from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await api.get('/products');
    setProducts(res.data);
  };

  const handleAdd = async () => {
    if (!name || !price) return;
    await api.post('/products', { name, price: parseFloat(price), category_id: categoryId });
    setName(''); setPrice(''); setCategoryId('');
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  return (
    <div>
      <h2>Produtos</h2>
      <div className="mb-3">
        <input className="form-control mb-2" placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
        <input className="form-control mb-2" placeholder="Preço" type="number" value={price} onChange={e => setPrice(e.target.value)} />
        <input className="form-control mb-2" placeholder="ID da Categoria" value={categoryId} onChange={e => setCategoryId(e.target.value)} />
        <button className="btn btn-primary" onClick={handleAdd}>Adicionar Produto</button>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Categoria</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.price)}</td>
              <td>{p.category_name}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Deletar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;
