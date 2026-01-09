import { SlSocialInstagram, SlSocialFacebook, SlSocialTumblr } from "react-icons/sl";

export const RedesSociales = () => {
  return (
    <section className="social-media">
      <div className="social-media-container">

        <h2 className="social-media-title">Seguinos y conocé nuestro trabajo</h2>

        <p className="social-media-text">
          En nuestras redes compartimos procesos, creaciones reales y nuevas ideas.
          Elegí tu red favorita y acompañanos.
        </p>

        <div className="social-media-links">

          <a className="social-media-link instagram" href="#">
            <SlSocialInstagram className="social-icon" />
            <span>Instagram</span>
          </a>

          <a className="social-media-link facebook" href="#">
            <SlSocialFacebook className="social-icon" />
            <span>Facebook</span>
          </a>

          <a className="social-media-link tiktok" href="#">
            <SlSocialTumblr className="social-icon" />
            <span>TikTok</span>
          </a>

        </div>
      </div>
    </section>
  );
};
