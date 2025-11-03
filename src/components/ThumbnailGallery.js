import React from "react";
import "../assests/css/ThumbnailGallery.css";

const ThumbnailGallery = ({ images, selectedImage, onSelect }) => {
  return (
    <div className="thumbnail-gallery">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Thumbnail ${index}`}
          onClick={() => onSelect(img)}
          className={`thumbnail ${selectedImage === img ? "active" : ""}`}
        />
      ))}
    </div>
  );
};

export default ThumbnailGallery;
