import React, { useState, useEffect } from 'react';
import api from '../api';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [totalPrice, setTotalPrice] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await api.get('/orders');
    setOrders(res.data);
  };

  const handleAdd = async () => {
    if (!customerName || !productId || !quantity || !totalPrice) return;
    await api.post('/orders', {
      customer_name: customerName,
      customer_phone: customerPhone,
      product_id: parseInt(productId),
      quantity: parseInt(quantity),
      total_price: parseFloat(totalPrice)
    });
    setCustomerName(''); setCustomerPhone(''); setProductId(''); setQuantity(''); setTotalPrice('');
    fetchOrders();
  };

  const handleDelete = async (id) => {
    await api.delete(`/orders/${id}`);
    fetchOrders();
  };

  return (
    <div>
      <h2>Pedidos</h2>
      <div className="mb-3">
        <input className="form-control mb-2" placeholder="Nome do Cliente" value={customerName} onChange={e => setCustomerName(e.target.value)} />
        <input className="form-control mb-2" placeholder="Tel. do Cliente" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} />
        <input className="form-control mb-2" placeholder="Cód. Produto" value={productId} onChange={e => setProductId(e.target.value)} />
        <input className="form-control mb-2" placeholder="Quantidade" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <input className="form-control mb-2" placeholder="Valor Total" value={totalPrice} onChange={e => setTotalPrice(e.target.value)} />
        <button className="btn btn-primary" onClick={handleAdd}>Adicionar Pedido</button>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome do Cliente</th>
            <th>Tel. do Cliente</th>
            <th>Cód. Produto</th>
            <th>Quantidade</th>
            <th>Valor Total</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customer_name}</td>
              <td>{o.customer_phone}</td>
              <td>{o.product_name}</td>
              <td>{o.quantity}</td>
              <td>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(o.total_price)}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(o.id)}>Deletar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;
