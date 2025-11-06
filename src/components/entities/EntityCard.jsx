const EntityCard = ({ post }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100">
        <div className="card-body">
          <div className="d-flex align-items-start mb-3">
            <span className="badge bg-primary me-2">ID: {post.id}</span>
            <span className="badge bg-secondary">Usuario: {post.userId}</span>
          </div>
          <h5 className="card-title text-capitalize">{post.title}</h5>
          <p className="card-text text-muted">{post.body}</p>
        </div>
        <div className="card-footer bg-transparent border-top-0">
          <small className="text-muted">
            <i className="bi bi-chat-left-text me-2"></i>
            Publicación #{post.id}
          </small>
        </div>
      </div>
    </div>
  );
};

export default EntityCard;
