import { Container, Card, Button } from "react-bootstrap";
import { FaWhatsapp } from "react-icons/fa";

export const Contacto = () => {
  return (
    <section className="contact" id="contacto">
      <Container className="d-flex justify-content-center">
        <Card className="contact-card text-center p-4 shadow-sm">
          <div className="contact-icon mb-3">
            <FaWhatsapp size={36} color="#25D366" />
          </div>

          <Card.Title className="contact-title">
            ¿Tienes una idea especial?
          </Card.Title>

          <Card.Text className="contact-description">
            Cuéntanos tu idea y la transformaremos en una creación única,
            pensada especialmente para vos. Pedí tu presupuesto sin compromiso y
            empezá a hacerla realidad hoy mismo.
          </Card.Text>

          <Button
            variant="success"
            href="https://wa.me/549XXXXXXXXXX"
            target="_blank"
            className="contact-button d-flex align-items-center justify-content-center gap-2 text-decoration-none"
          >
            <FaWhatsapp size={20} />
            WhatsApp
          </Button>
        </Card>
      </Container>
    </section>
  );
};
