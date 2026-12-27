import { useState } from 'react';

export default function EditorialImage({
  media,
  className = '',
  imgClassName = '',
  eager = false,
  aspectRatio,
}) {
  const [src, setSrc] = useState(media.localSrc);

  const handleError = () => {
    if (src !== media.fallbackSrc) {
      setSrc(media.fallbackSrc);
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#EBE4D6] ${className}`}
      style={{ aspectRatio: aspectRatio || media.aspect || '4/3' }}
    >
      <img
        src={src}
        alt={media.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        onError={handleError}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
      />
    </div>
  );
}
