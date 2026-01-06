

export const Menu = () => {
  return (
    <>
      <header class="header">
        <div class="header-logo">
          <div class="header-icon">
          </div>
          <h2 class="header-title">Arte en Porcelana</h2>
        </div>
        <div class="header-nav">
          <div class="header-nav-links">
            <a class="header-link" href="#">
              Inicio
            </a>
            <a class="header-link" href="#galeria">
              Galería
            </a>
            <a class="header-link" href="#contacto">
              Contacto
            </a>
          </div>
          <button class="header-button">
            <span>Login Admin</span>
          </button>
        </div>
        <div class="header-menu-mobile">
          <span class="material-symbols-outlined">menu</span>
        </div>
      </header>
    </>
  );
};
