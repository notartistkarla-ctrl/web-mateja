import { useState, useEffect } from "react";

export default function Carousel({ images = [], folder = "" }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setCurrent(0);
  }, [images]);

  if (!images.length) return null;

  const imagePath = `/illustrations/${folder}/${images[current]}`;

  return (
    <div className="carousel">
      <button onClick={() =>
        setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))
      }>
        ‹
      </button>

      <img src={imagePath} alt="" />

      <button onClick={() =>
        setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))
      }>
        ›
      </button>
    </div>
  );
}
