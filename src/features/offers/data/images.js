// src/features/offers/data/images.js
// Image mappings for city images in Next.js

// Since images are in public/assets, we reference them directly
export const imageMap = {
  goteborg: {
    png: "/assets/goteborg.png",
  },
  boras: {
    png: "/assets/boras.png",
  },
  alingsas: {
    png: "/assets/alingsas.png",
  },
  kungsbacka: {
    png: "/assets/kungsbacka.png",
  },
  lerum: {
    png: "/assets/lerum.png",
  },
  trollhattan: {
    png: "/assets/trollhattan.png",
  },
  uddevalla: {
    png: "/assets/uddevalla.png",
  },
  vanersborg: {
    png: "/assets/vanersborg.png",
  },
};

// Public fallbacks
export const fallbackImg = {
  webp: "/assets/cities/placeholder.webp",
  png: "/assets/cities/placeholder.png",
};
