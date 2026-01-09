import { Col, Row, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container className="footer-container">
        
        {/* Fila superior */}
        <Row className="gy-4 align-items-center text-center text-md-start">
          
          {/* Columna 1: Marca y Eslogan */}
          <Col xs={12} md={4} className="mb-3 mb-md-0">
            <div className="footer-logo">
              <h5 className="footer-title">IsaCreaciones</h5>
              <span className="footer-brand">
                Arte en Porcelana Fría
              </span>
            </div>
          </Col>

          {/* Columna 2: Información Útil */}
          <Col xs={12} md={4}>
            <div className="footer-links">
                <h6 className="footer-heading">Información</h6>
                <ul>
                <li>
                    <Link to="/contacto" className="footer-link">
                    Contacto
                    </Link>
                </li>
                <li>
                    <Link to="/pedidos" className="footer-link">
                    Pedidos Personalizados
                    </Link>
                </li>
                <li>
                    <Link to="/faq" className="footer-link">
                    Preguntas frecuentes
                    </Link>
                </li>
                </ul>
            </div>
          </Col>

          {/* Columna 3: Cliente */}
          <Col xs={12} md={4}>
            <div className="footer-links">
                <h6 className="footer-heading">Cliente</h6>
                <ul>
                <li>
                    <Link to="/cuidados" className="footer-link">
                    Cuidados de la pieza
                    </Link>
                </li>
                <li>
                    <Link to="/privacidad" className="footer-link">
                    Política de privacidad
                    </Link>
                </li>
                <li>
                    <Link to="/sobre-mi" className="footer-link">
                    Sobre la Artista
                    </Link>
                </li>
                </ul>
            </div>
          </Col>
        </Row>

        {/* Fila inferior */}
        <div className="footer-copyright">
          <span>
            © {new Date().getFullYear()} Arte en Porcelana. Hecho con ♥ por IsaCreaciones.
          </span>
          <div className="footer-signature">
            <span className="footer-signature-label">Desarollado por:</span>
            <a
              href="https://instagram.com/codemax.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-signature-link"
            >
              <FaInstagram /> CodeMax.Dev
            </a>
          </div>
        </div>

      </Container>
    </footer>
  );
};