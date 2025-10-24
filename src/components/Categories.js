import React, { useState, useEffect } from 'react';
import api from '../api';

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await api.get('/categories');
    setCategories(res.data);
  };

  const handleAdd = async () => {
    if (!name) return;
    await api.post('/categories', { name, description });
    setName(''); setDescription('');
    fetchCategories();
  };

  const handleDelete = async (id) => {
    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <div>
      <h2>Categorias</h2>
      <div className="mb-3">
        <input className="form-control mb-2" placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
        <input className="form-control mb-2" placeholder="Descrição" value={description} onChange={e => setDescription(e.target.value)} />
        <button className="btn btn-primary" onClick={handleAdd}>Adicionar Categoria</button>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.description}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Categories;
