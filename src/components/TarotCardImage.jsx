import { useState } from "react";

import { getCardImage } from "../utils/getCardImage";

function TarotCardImage({ card }) {
  const [failedImage, setFailedImage] = useState(null);

  const imageUrl = getCardImage(card.id);

  const hasImageError = !imageUrl || failedImage === imageUrl;

  const orientation = card.isReversed ? "reversed" : "upright";

  return (
    <div className="tarot-artwork">
      {hasImageError ? (
        <div
          className="tarot-artwork-fallback"
          role="img"
          aria-label={`${card.name} artwork unavailable`}
        >
          <span aria-hidden="true">✧</span>

          <p>{card.name}</p>

          <small>Artwork unavailable</small>
        </div>
      ) : (
        <img
          src={imageUrl}
          alt={`${card.name} tarot card, ${orientation}`}
          className={`tarot-artwork-image ${
            card.isReversed ? "tarot-artwork-reversed" : ""
          }`}
          decoding="async"
          loading="lazy"
          onError={() => setFailedImage(imageUrl)}
        />
      )}
    </div>
  );
}

export default TarotCardImage;
