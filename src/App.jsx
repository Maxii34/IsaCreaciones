import { Container } from "react-bootstrap"
import { Footer } from "./components/shared/Footer"
import { Menu } from "./components/shared/Menu"
import { Contacto } from "./components/ui/Contacto"
import { Galeria } from "./components/ui/Galeria"
import { GalleryGrid } from "./components/ui/GalleryGrip"
import { Hero } from "./components/ui/Hero"
import { RedesSociales } from "./components/ui/RedesSociales"

function App() {

  return (
    <>
      <Menu />
      <Container>
    <main>
      <Hero />
      <Galeria />
      <GalleryGrid />
      <RedesSociales />
      <Contacto />
    </main>
      </Container>
      <Footer />
    </>
  )
}

export default App
