

import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export const Menu = () => {
  return (
    <Navbar
      expand="lg"
      className="header"
      sticky="top"
      bg="light"
      data-bs-theme="light"
    >
      <Container>
        <Navbar.Brand as={Link} to="/">
          Arte en Porcelana
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="header-link">
              Inicio
            </Nav.Link>
            <Nav.Link href="#galeria" className="header-link">
              Galería
            </Nav.Link>
            <Nav.Link href="#contacto" className="header-link">
              Contacto
            </Nav.Link>
          </Nav>
          <Button className="header-button">Login Admin</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
