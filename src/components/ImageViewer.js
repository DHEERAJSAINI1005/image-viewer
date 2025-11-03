import React from "react";
import "../assests/css/ImageViewer.css";

const ImageViewer = ({ selectedImage }) => {
  return (
    <div className="image-viewer">
      <img src={selectedImage} alt="Selected" className="main-image"/>
    </div>
  );
};

export default ImageViewer;
