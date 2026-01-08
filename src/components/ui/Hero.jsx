

export const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-label">Hecho a mano con amor</span>
          <h1 className="hero-title">
            Tus ideas cobran vida en <span className="hero-highlight">porcelana fría</span>
          </h1>
          <p className="hero-description">
            Diseñamos muñecos personalizados a pedido, perfectos para decorar tortas, sorprender con un regalo especial o destacar en cualquier evento. Cada creación es única y está hecha para perdurar en el tiempo.
          </p>
          <div className="hero-buttons">
            <button className="hero-button-primary">
              Ver Galería
            </button>
            <button className="hero-button-secondary">
              Cómo pedir
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-wrapper" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC2bSmBWVaf9o-kFFy7altiNEqDDwuGQ8CJKuoWxVL5jg4OrtcL3o4mj940q0Gs6oebI8tA4E_clVsGN45hBmPIIUZ2Gt2qTDaqUnInJTUJqjJTk16nAEBy_T4GmWckqjT3zjD5a_Zf0_1jnAZM7IeIYGjqp66nY_G35gfPSCLzlJrZ9XHZCYlSmVd8mGXxSCAurLu-UraEnxDfmBa5Q13NK74fMxHV8eZZKXZmSfLaUcHOGsNoZfZ1ewKlzHFRbMSLY8HrbROvnjk")'}}></div>
        </div>
      </div>
    </section>
  );
};

