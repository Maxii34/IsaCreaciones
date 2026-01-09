import { Container } from "react-bootstrap";
import { Contacto } from "../ui/Contacto";
import { Galeria } from "../ui/Galeria";
import { GalleryGrid } from "../ui/GalleryGrip";
import { Hero } from "../ui/Hero";
import { RedesSociales } from "../ui/RedesSociales";

export const Inicio = () => {
  return (
    <>
      <Container>
        <main>
          <Hero />
          <Galeria />
          <GalleryGrid />
          <RedesSociales />
          <Contacto />
        </main>
      </Container>
    </>
  );
};