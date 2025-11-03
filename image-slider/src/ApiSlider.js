import React, { useEffect, useState } from "react";
import CustomCarousel from "./CustomCarousel"; // import your slider component
import "./custom.slider.css";

function ApiSlider() {
  const [images, setImages] = useState([]);

  // Fetch images from public API
  useEffect(() => {
    // Option 1: Picsum Photos (real images)
    fetch("https://picsum.photos/v2/list?page=1&limit=5")
      // Option 2: JSONPlaceholder Photos (fake image data)
      // fetch("https://jsonplaceholder.typicode.com/photos?_limit=5")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((err) => console.error("Error fetching images:", err));
  }, []);

  if (images.length === 0) {
    return <p style={{ textAlign: "center", color: "white" }}>Loading images...</p>;
  }

  return (
    <div style={{ width: "100%", background: "black" }}>
      <h2
        style={{
          textAlign: "center",
          color: "white",
          padding: "10px",
        }}
      >
        Image Slider using API Integration
      </h2>

      {/* Pass API images as children to CustomCarousel */}
      <CustomCarousel>
        {images.map((img, index) => (
          <div key={index} style={{ width: "100%", height: "100%" }}>
            {/* If using Picsum Photos */}
            <img
              src={img.download_url}
              alt={img.author}
              style={{ width: "100%", height: "auto" }}
            />
            <p style={{ textAlign: "center", color: "white" }}>{img.author}</p>

            {/* If using JSONPlaceholder, use: */}
            {/* <img src={img.url} alt={img.title} style={{ width: "100%" }} /> */}
          </div>
        ))}
      </CustomCarousel>
    </div>
  );
}

export default ApiSlider;
