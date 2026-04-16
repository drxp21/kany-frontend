import React, { useState, useEffect } from 'react';
import { getProducts } from '../api/products';
import { getClients } from '../api/clients';
import { getDocuments } from '../api/documents';

export default function Dashboard() {
  const [data, setData] = useState({ products: 0, clients: 0, documents: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [products, clients, documents] = await Promise.all([
          getProducts().catch(() => []),
          getClients().catch(() => []),
          getDocuments().catch(() => [])
        ]);

        setData({
          products: Array.isArray(products) ? products.length : 0,
          clients: Array.isArray(clients) ? clients.length : 0,
          documents: Array.isArray(documents) ? documents.length : 0
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-8">Chargement...</div>;
  if (error) return <div className="p-8 text-red-500">Erreur: {error}</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Tableau de Bord</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-gray-500">Total Produits</h2>
          <p className="text-3xl font-bold">{data.products}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-gray-500">Total Clients</h2>
          <p className="text-3xl font-bold">{data.clients}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-gray-500">Total Documents</h2>
          <p className="text-3xl font-bold">{data.documents}</p>
        </div>
      </div>
    </div>
  );
}
