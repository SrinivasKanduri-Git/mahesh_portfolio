import type { CSSProperties } from 'react';
import { srcset, assetUrl, WIDTHS, type AssetKind } from '@/core/world/worldMap';

interface Props {
  kind: AssetKind;
  name: string;
  alt?: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
  draggable?: boolean;
}

/** Responsive WebP <img> backed by the optimized asset pipeline. */
export function Picture({ kind, name, alt = '', sizes = '100vw', eager = false, className, style, draggable = false }: Props) {
  const widths = WIDTHS[kind];
  const fallback = widths[widths.length - 1];
  return (
    <img
      className={className}
      style={style}
      src={assetUrl(kind, name, fallback)}
      srcSet={srcset(kind, name, widths)}
      sizes={sizes}
      alt={alt}
      draggable={draggable}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
