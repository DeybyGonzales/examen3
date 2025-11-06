const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container text-center">
        <p className="mb-2">
          &copy; {new Date().getFullYear()} JSONPlaceholder Feed
        </p>
        <p className="mb-0 text-muted small">
          Proyecto desarrollado con React + Vite
        </p>
      </div>
    </footer>
  );
};

export default Footer;
