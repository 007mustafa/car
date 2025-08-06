import React, { useState } from "react";
import "./Slider.css";

const VideoSlider = () => {
  const videos = [
    {
      src: "/videos/carbg.mp4",
      title: "The Dawn of Flame"
    },
    {
      src: "/videos/carbg.mp4",
      title: "Shadows of the Void"
    },
    {
      src: "/videos/carbg.mp4",
      title: "Celestial Pulse"
    },
    {
      src: "/videos/carbg.mp4",
      title: "Chrono Drift"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? videos.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === videos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const getIndex = (offset) => {
    return (currentIndex + offset + videos.length) % videos.length;
  };

  return (
    <section className="video-slider-section">
      <h2 className="slider-heading">Featured Cinematic Clips</h2>
      <div className="slider-wrapper">
        <button className="slider-btn prev-btn" onClick={prevSlide}>
          &#10094;
        </button>

        <div className="video-carousel">
          <div className="video-item left">
            <video
              src={videos[getIndex(-1)].src}
              muted
              loop
              autoPlay
              playsInline
              className="video-thumb"
            />
            <p className="video-title">{videos[getIndex(-1)].title}</p>
          </div>

          <div className="video-item center">
            <video
              src={videos[currentIndex].src}
              controls
              autoPlay
              muted
              playsInline
              className="video-main"
            />
            <p className="video-title">{videos[currentIndex].title}</p>
          </div>

          <div className="video-item right">
            <video
              src={videos[getIndex(1)].src}
              muted
              loop
              autoPlay
              playsInline
              className="video-thumb"
            />
            <p className="video-title">{videos[getIndex(1)].title}</p>
          </div>
        </div>

        <button className="slider-btn next-btn" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    </section>
  );
};

export default VideoSlider;
