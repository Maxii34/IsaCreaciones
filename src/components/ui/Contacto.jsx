export const Contacto = () => {
  return (
    <>
      <section className="contact" id="contacto">
        <div className="contact-card">
          <div className="contact-icon">
            <span className="material-symbols-outlined">chat</span>
          </div>
          <h2 className="contact-title">¿Tienes una idea especial?</h2>
          <p className="contact-description">
            Cuéntanos qué necesitas y lo haremos realidad. Hacemos envíos a todo
            el país. ¡Pide tu presupuesto sin compromiso!
          </p>
          <button className="contact-button">
            <span className="material-symbols-outlined">perm_phone_msg</span>
            Cotiza tu pedido aquí
          </button>
        </div>
      </section>
    </>
  );
};
