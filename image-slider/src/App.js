import React, { useEffect, useState } from "react";
import CustomSlider from "./components/custom.slider";
import "./styles.css";

export default function App() {
  const [images, setImages] = useState([]);

  // Fetch images from the Picsum API
  useEffect(() => {
    fetch("https://picsum.photos/v2/list?page=1&limit=10")
      .then((response) => response.json())
      .then((data) => {
        setImages(
          data.map((item) => ({
            id: item.id,
            imgURL: item.download_url,
            imgAlt: `Image by ${item.author}`,
          }))
        );
      })
      .catch((error) => console.error("Error fetching images:", error));
  }, []);

  return (
    <div className="App">
      {/* Show loader if images not yet fetched */}
      {images.length === 0 ? (
        <p>Loading images...</p>
      ) : (
        <CustomSlider>
          {images.map((image) => (
            <img
              key={image.id}
              src={image.imgURL}
              alt={image.imgAlt}
              style={{ width: "100%", height: "400px", objectFit: "cover" }}
            />
          ))}
        </CustomSlider>
      )}

      <div className="info">
        <h1>ReactJS Slider (API Integrated)</h1>
        <h2>Features</h2>
        <ul>
          <li>Autoplay every 5 seconds</li>
          <li>Next and Previous Buttons</li>
          <li>Slide selection dots</li>
          <li>Dynamic image loading from API</li>
        </ul>
        <h3>Made by Sivasenthil 🚀</h3>
      </div>
    </div>
  );
}
