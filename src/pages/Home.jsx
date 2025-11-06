import Hero from '../components/home/Hero';
import UsersList from '../components/home/UsersList';

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-3">Usuarios Disponibles</h2>
          <p className="text-muted">
            Lista de usuarios obtenidos desde JSONPlaceholder API
          </p>
        </div>
        <UsersList />
      </div>
    </div>
  );
};

export default Home;
