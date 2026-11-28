import { useState } from "react";

const fallbackImages = [
  "/food-fallback.svg",
  "/food-pizza.svg",
  "/food-burger.svg",
  "/food-noodles.svg",
  "/food-dosa.svg",
  "/food-dessert.svg",
  "/food-coffee.svg"
];

function getFallbackImage(alt = "") {
  const value = alt.toLowerCase();

  if (value.includes("pizza")) return "/food-pizza.svg";
  if (value.includes("burger") || value.includes("kfc") || value.includes("chicken")) {
    return "/food-burger.svg";
  }
  if (value.includes("dosa") || value.includes("idli") || value.includes("south")) {
    return "/food-dosa.svg";
  }
  if (value.includes("noodle") || value.includes("wok") || value.includes("chinese")) {
    return "/food-noodles.svg";
  }
  if (value.includes("coffee") || value.includes("latte") || value.includes("brew")) {
    return "/food-coffee.svg";
  }
  if (value.includes("cake") || value.includes("dessert") || value.includes("muffin")) {
    return "/food-dessert.svg";
  }

  const hash = [...value].reduce((total, character) => total + character.charCodeAt(0), 0);
  return fallbackImages[hash % fallbackImages.length];
}

export default function ImageWithFallback({ src, alt, ...props }) {
  const fallbackImage = getFallbackImage(alt);
  const [imageSrc, setImageSrc] = useState(src || fallbackImage);

  return (
    <img
      {...props}
      src={imageSrc}
      alt={alt}
      onError={() => setImageSrc(fallbackImage)}
    />
  );
}
