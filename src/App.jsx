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
    <main>
      <Hero />
      <Galeria />
      <GalleryGrid />
      <RedesSociales />
      <Contacto />
      <Footer />

    </main>
      
    </>
  )
}

export default App
