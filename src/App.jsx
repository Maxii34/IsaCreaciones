import { BrowserRouter, Route, Routes } from "react-router";
import { Inicio } from "./components/pages/Inicio";
import { Footer } from "./components/shared/Footer";
import { Menu } from "./components/shared/Menu";


function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Inicio />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
