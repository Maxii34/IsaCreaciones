export const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <span className="material-symbols-outlined">palette</span>
            <span className="footer-brand">Arte en Porcelana</span>
          </div>
          <div className="footer-links">
            <a className="footer-link" href="#">
              Términos y condiciones
            </a>
            <a className="footer-link" href="#">
              Política de privacidad
            </a>
            <a className="footer-link" href="#">
              Preguntas frecuentes
            </a>
          </div>
          <div className="footer-copyright">
            © 2023 Arte en Porcelana. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </>
  );
};
