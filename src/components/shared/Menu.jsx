

export const Menu = () => {
  return (
    <>
      <header className="header">
        <div className="header-logo">
          <div className="header-icon">
          </div>
          <h2 className="header-title">Arte en Porcelana</h2>
        </div>
        <div className="header-nav">
          <div className="header-nav-links">
            <a className="header-link" href="#">
              Inicio
            </a>
            <a className="header-link" href="#galeria">
              Galería
            </a>
            <a className="header-link" href="#contacto">
              Contacto
            </a>
          </div>
          <button className="header-button">
            <span>Login Admin</span>
          </button>
        </div>
        <div className="header-menu-mobile">
          <span className="material-symbols-outlined">menu</span>
        </div>
      </header>
    </>
  );
};
