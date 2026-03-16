import { useState } from "react";
import "./Carousel.css";

export function Carousel({ images }) {
  const [index, setIndex] = useState(0);

  const goLeft = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  const goRight = () =>
    setIndex((prev) => (prev + 1) % images.length);

  const current = images[index];

  return (
    <div className="carousel">
      <button
        className="carousel__btn carousel__btn--left"
        onClick={goLeft}
        aria-label="Previous"
      >
        &#8592;
      </button>

      <div className="carousel__frame">
        <img
          key={current.id}
          src={current.src}
          alt={current.alt}
          className="carousel__image"
        />
        <div className="carousel__label">{current.label}</div>
      </div>

      <button
        className="carousel__btn carousel__btn--right"
        onClick={goRight}
        aria-label="Next"
      >
        &#8594;
      </button>

      <div className="carousel__dots">
        {images.map((img, i) => (
          <button
            key={img.id}
            className={`carousel__dot ${i === index ? "carousel__dot--active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}