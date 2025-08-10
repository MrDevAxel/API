import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('Erreur lors du chargement des utilisateurs');
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: 'center' }}>Chargement...</p>;
  if (error) return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Liste des utilisateurs</h1>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {listOfUser.map(user => (
          <li key={user.id} style={{
            background: '#f9f9f9',
            margin: '10px 0',
            padding: '15px 20px',
            borderRadius: '8px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ margin: '0 0 5px' }}>{user.name}</h2>
            <p style={{ margin: 0, color: '#555' }}>{user.email}</p>
            <p style={{ margin: 0, color: '#777', fontSize: '0.9em' }}>{user.company.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
