import { useState, useEffect } from 'react';
import { getUsers } from '../../services/api';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError('Error al cargar los usuarios:' + err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="row g-4">
      {users.map((user) => (
        <div key={user.id} className="col-md-6 col-lg-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="d-flex align-items-center mb-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold me-3"
                  style={{
                    width: '50px',
                    height: '50px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  }}
                >
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h5 className="card-title mb-0">{user.name}</h5>
                  <small className="text-muted">@{user.username}</small>
                </div>
              </div>
              <p className="card-text">
                <i className="bi bi-envelope me-2"></i>
                {user.email}
              </p>
              <p className="card-text mb-0">
                <i className="bi bi-building me-2"></i>
                {user.company.name}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UsersList;
