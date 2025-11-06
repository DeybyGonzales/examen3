import EntitiesList from '../components/entities/EntitiesList';

const Entities = () => {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-3">
          <i className="bi bi-newspaper me-2"></i>
          Publicaciones
        </h2>
        <p className="text-muted">
          Explora todas las publicaciones disponibles en JSONPlaceholder
        </p>
      </div>
      <EntitiesList />
    </div>
  );
};

export default Entities;
