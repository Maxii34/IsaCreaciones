export const RedesSociales = () => {
  return (
    <>
      <section className="social-media">
        <div className="social-media-container">
          <h2 className="social-media-title">Síguenos en nuestras redes</h2>
          <div className="social-media-links">
            <a className="social-media-link" href="#">
              <div className="social-media-icon instagram">
                <span className="material-symbols-outlined">photo_camera</span>
              </div>
              <span className="social-media-label">Instagram</span>
            </a>
            <a className="social-media-link" href="#">
              <div className="social-media-icon facebook">
                <span className="material-symbols-outlined">thumb_up</span>
              </div>
              <span className="social-media-label">Facebook</span>
            </a>
            <a className="social-media-link" href="#">
              <div className="social-media-icon tiktok">
                <span className="material-symbols-outlined">music_note</span>
              </div>
              <span className="social-media-label">TikTok</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
