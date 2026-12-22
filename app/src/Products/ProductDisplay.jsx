import { Localized } from "../i18n/Language";
import React from "react";

const ProductDisplay = ({ image, altText, width, height }) => {
  return (
    <Localized as="div" className="relative flex items-center justify-center">
      {/* GLOW DE FONDO */}
      <Localized as="div" className="absolute h-[420px] w-[420px] rounded-full bg-[var(--color-primary)]/15 blur-3xl" />

      {/* IMAGEN PRINCIPAL */}

      <Localized as="img"
        loading="lazy"
        decoding="async"
        src={image}
        width={width} height={height}
        alt={altText}
        draggable="false"
        className="relative z-10 rounded-2xl w-full max-w-[680px] object-contain drop-shadow-[0_0_60px_rgba(192,253,185,0.22)] animate-float"
      />
    </Localized>
  );
};

export default ProductDisplay;