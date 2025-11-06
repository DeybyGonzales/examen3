const Hero = () => {
  return (
    <div className="bg-gradient py-5" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8 mx-auto text-center text-white">
            <h1 className="display-3 fw-bold mb-4 text-black">
              JSONPlaceholder Feed
            </h1>
            <p className="lead mb-4 text-black">
              Aplicación desarrollada en React que consume datos desde la API pública 
              JSONPlaceholder. Explora usuarios, publicaciones y comentarios de forma 
              interactiva y moderna.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <span className="badge bg-light text-dark px-3 py-2">React</span>
              <span className="badge bg-light text-dark px-3 py-2">Vite</span>
              <span className="badge bg-light text-dark px-3 py-2">React Router</span>
              <span className="badge bg-light text-dark px-3 py-2">Axios</span>
              <span className="badge bg-light text-dark px-3 py-2">Bootstrap</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
