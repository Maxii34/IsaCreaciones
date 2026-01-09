import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { GalleryCard } from "./GalleryCard";

export const GalleryGrid = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const galleryItems = [
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdYMPNZi7kYSPM7qAQJHCQ3xW8uR5k_Qhm7-T3QbuUpW_Ea6k0v6MtLTST693jwW2wkHQ71zxUZenbGlrj58Qnwye944c19lYiIKYYD-EgoYmItXjiDC4wfpsF0bk8s4djzRuPrOysHzJtwEIGKDjdcg7OKSW2Pu-tL-BhqCIMRU4fSZTq19WZItioI_Dd03G5DlmN1QZ7vnnPeZiJRCWfutSD6IFQPiBNg2KBh0W1IU3tgR40YspXiHB7_tCWfbHPxod7Erk09NM",
      title: "Novios Personalizados",
      description: "Detalles únicos para bodas"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD91rqEupBKIzTowmmJEb1xFEV-bm3ejYbJLHZuLmNSKD-QSCK30XL3mBSjx92j48xNcIHPSF0VpRPpcK8sS9sXftXQzmyyUx3nC9GVwDZsQvZyqQZDQduKr3tiCq6zXYH6_o6h-V7QFPQHkhpFwsn5cxQOpi0xdVVZkEugI1VkjVQoibeqkGRFkrbL26xpinJ0giaB9RIaVF-o5u6aiAHGN0mjphaLytn3vC1eC4MHLYYuLs-aNF6XPGTyN0sSvcvFebYZE7fFudU",
      title: "Personajes Infantiles",
      description: "Magia para cumpleaños"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5rn3GaWJAiFlqrEjBUZrsVdVFuKpHoacTfubacbeoGyd0gDPnSh4RuyNb_2Vsrm9pp41S5v6-RRiJYpkvdUrhFqQy5LHR2JWFxwvJaQW_H8pIukz5ZYDZNDs6TM1xW6bNB14_Dk4bqy9zXyyS6_yl6820F_8ib_4D9eViKNci4TKadxBDm72NoxwHFsOpiq3cnoRyNJqayNaxcg-IPd3qYDyjyBCSX26_mHt_U6yJfDUW16uquaMCJhNdWbm_GBkwI0OfJM8t9Go",
      title: "Mascotas",
      description: "Recuerdos para siempre"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRbABtuhcbm7A3yjCy4gR5UO9QTOikIXqTmZlfoRUr5Vx6KAgjzIv5IYcXwpnycvtmNOydBN8l7GZk8-c8isOMjnOtFxp8gz_1Dm7jOBVv6vKWvERWZSqSI0XIp_PlEFTJhvWgzIWJim0EyXp4hItUnjGzwuO3OCPtwEWaz8SSY1WY3JTNJUgOMXKU69DB2oyyPWQUstPoTRhVvA9Rci9pf8cW4YrUWOtkxGchnifOASv77wTya_mC4PvjQrUk7NkR-3iE3n7nlRc",
      title: "Souvenirs Eventos",
      description: "Delicadeza para Baby Shower"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdYMPNZi7kYSPM7qAQJHCQ3xW8uR5k_Qhm7-T3QbuUpW_Ea6k0v6MtLTST693jwW2wkHQ71zxUZenbGlrj58Qnwye944c19lYiIKYYD-EgoYmItXjiDC4wfpsF0bk8s4djzRuPrOysHzJtwEIGKDjdcg7OKSW2Pu-tL-BhqCIMRU4fSZTq19WZItioI_Dd03G5DlmN1QZ7vnnPeZiJRCWfutSD6IFQPiBNg2KBh0W1IU3tgR40YspXiHB7_tCWfbHPxod7Erk09NM",
      title: "Novios Personalizados",
      description: "Detalles únicos para bodas"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD91rqEupBKIzTowmmJEb1xFEV-bm3ejYbJLHZuLmNSKD-QSCK30XL3mBSjx92j48xNcIHPSF0VpRPpcK8sS9sXftXQzmyyUx3nC9GVwDZsQvZyqQZDQduKr3tiCq6zXYH6_o6h-V7QFPQHkhpFwsn5cxQOpi0xdVVZkEugI1VkjVQoibeqkGRFkrbL26xpinJ0giaB9RIaVF-o5u6aiAHGN0mjphaLytn3vC1eC4MHLYYuLs-aNF6XPGTyN0sSvcvFebYZE7fFudU",
      title: "Personajes Infantiles",
      description: "Magia para cumpleaños"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5rn3GaWJAiFlqrEjBUZrsVdVFuKpHoacTfubacbeoGyd0gDPnSh4RuyNb_2Vsrm9pp41S5v6-RRiJYpkvdUrhFqQy5LHR2JWFxwvJaQW_H8pIukz5ZYDZNDs6TM1xW6bNB14_Dk4bqy9zXyyS6_yl6820F_8ib_4D9eViKNci4TKadxBDm72NoxwHFsOpiq3cnoRyNJqayNaxcg-IPd3qYDyjyBCSX26_mHt_U6yJfDUW16uquaMCJhNdWbm_GBkwI0OfJM8t9Go",
      title: "Mascotas",
      description: "Recuerdos para siempre"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRbABtuhcbm7A3yjCy4gR5UO9QTOikIXqTmZlfoRUr5Vx6KAgjzIv5IYcXwpnycvtmNOydBN8l7GZk8-c8isOMjnOtFxp8gz_1Dm7jOBVv6vKWvERWZSqSI0XIp_PlEFTJhvWgzIWJim0EyXp4hItUnjGzwuO3OCPtwEWaz8SSY1WY3JTNJUgOMXKU69DB2oyyPWQUstPoTRhVvA9Rci9pf8cW4YrUWOtkxGchnifOASv77wTya_mC4PvjQrUk7NkR-3iE3n7nlRc",
      title: "Souvenirs Eventos",
      description: "Delicadeza para Baby Shower"
    },
  ];

  return (
    <section className="gallery-grid-section">
      <div className="gallery-grid-container">
        <div className="gallery-grid my-3">
          {galleryItems.map((item, index) => (
            <div key={index} data-aos="fade-up">
              <GalleryCard
                image={item.image}
                title={item.title}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
