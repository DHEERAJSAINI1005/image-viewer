import React, { useState } from "react";
import ImageViewer from "./components/ImageViewer";
import ThumbnailGallery from "./components/ThumbnailGallery";
import img1 from "./assests/images/image1.avif";
import img2 from "./assests/images/image2.jpg";
import img3 from "./assests/images/image3.avif";
import img4 from "./assests/images/image4.avif";
import img5 from "./assests/images/image5.avif";
import img6 from "./assests/images/image6.avif";
import "./App.css";

function App() {
  const images = [img1, img2, img3, img4, img5,img6];
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="app">
      <ImageViewer selectedImage={selectedImage} />
      <ThumbnailGallery
        images={images}
        selectedImage={selectedImage}
        onSelect={setSelectedImage}
      />
    </div>
  );
}

export default App;
