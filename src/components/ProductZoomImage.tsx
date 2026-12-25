import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface ProductZoomImageProps {
  src: string;
  alt: string;
  objectPosition?: string;
  onOpenLightbox: () => void;
}

export function ProductZoomImage({
  src,
  alt,
  objectPosition = 'center center',
  onOpenLightbox,
}: ProductZoomImageProps) {
  const [hoverZoom, setHoverZoom] = useState(false);
  const [touchZoom, setTouchZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const updateOrigin = (clientX: number, clientY: number, rect: DOMRect) => {
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    updateOrigin(e.clientX, e.clientY, rect);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchZoom || e.touches.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    updateOrigin(e.touches[0].clientX, e.touches[0].clientY, rect);
  };

  const activeScale = hoverZoom || touchZoom ? 1.85 : 1;

  return (
    <div
      onMouseEnter={() => setHoverZoom(true)}
      onMouseLeave={() => setHoverZoom(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setTouchZoom((prev) => !prev)}
      onTouchMove={handleTouchMove}
      onClick={onOpenLightbox}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenLightbox();
        }
      }}
      aria-label="Hover or tap to zoom sneaker photograph; click for fullscreen"
      className="group relative aspect-[4/3] w-full overflow-hidden bg-[#ECECE6] dark:bg-[#171717] cursor-zoom-in select-none"
    >
      <div
        className="w-full h-full transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `scale(${activeScale})`,
          transformOrigin: `${origin.x}% ${origin.y}%`,
        }}
      >
        <SmartImage
          src={src}
          alt={alt}
          objectPosition={objectPosition}
          loading="eager"
          className="w-full h-full object-cover"
        />
      </div>

      <span className="absolute bottom-4 right-4 px-3 py-2 flex items-center gap-1.5 bg-[#101010]/80 text-[#F5F5F0] text-[11px] font-mono uppercase tracking-wider opacity-85 group-hover:opacity-100 transition-opacity pointer-events-none">
        <ZoomIn className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Hover to zoom · Click fullscreen</span>
        <span className="sm:hidden">{touchZoom ? 'Tap to reset' : 'Tap to zoom'}</span>
      </span>
    </div>
  );
}
