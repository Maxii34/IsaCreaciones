import { BsEye } from "react-icons/bs";

export const GalleryCard = ({ image, title, description }) => {
  return (
    <div className="gallery-card">
      <div className="gallery-card-image">
        <div className="gallery-card-image-inner" style={{backgroundImage: `url("${image}")`}}></div>
      </div>
      <div className="gallery-card-content">
        <h3 className="gallery-card-title">{title}</h3>
        <p className="gallery-card-description">{description}</p>
        <div className="gallery-card-button-wrapper">
          <button className="gallery-card-button">
            <BsEye /> Ver Más
          </button>
        </div>
      </div>
    </div>
  );
};

