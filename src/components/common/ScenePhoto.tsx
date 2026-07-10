interface ScenePhotoProps {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}

/** Full-bleed scene photo — served from /public at original resolution. */
export function ScenePhoto({ src, alt = '', className, priority }: ScenePhotoProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      draggable={false}
    />
  );
}
