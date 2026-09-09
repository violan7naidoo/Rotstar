import Image, { type ImageProps } from 'next/image'
import { HiSparkles } from 'react-icons/hi2'

/**
 * A `next/image` (always `fill`) with an always-visible label stating that the
 * picture is an AI-generated concept illustration of ROTSTAR's vision and not a
 * photograph of a real event, participant or sponsor.
 *
 * Variants:
 *  - `badge`   (default) small pill, for cards and medium images
 *  - `compact` shorter, tighter pill that fits 150px-wide gallery tiles on phones
 *  - `caption` pill plus a one-line explanation, for full-width hero banners
 *
 * Drop it inside any `relative` container, exactly where an `<Image fill />` was.
 */

export const CONCEPT_IMAGE_NOTICE =
  "AI-generated concept image. This illustrates ROTSTAR's vision and does not show an actual event, participant or sponsor."

type Variant = 'badge' | 'compact' | 'caption'
type Position = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'

type ConceptImageProps = Omit<ImageProps, 'fill' | 'alt'> & {
  alt: string
  variant?: Variant
  position?: Position
}

// Tailwind needs the full class strings to be statically present, hence two maps.
const positionClass: Record<Position, string> = {
  'bottom-right': 'bottom-3 right-3 items-end text-right',
  'bottom-left': 'bottom-3 left-3 items-start text-left',
  'top-right': 'top-3 right-3 items-end text-right',
  'top-left': 'top-3 left-3 items-start text-left',
}

const compactPositionClass: Record<Position, string> = {
  'bottom-right': 'bottom-2 right-2 items-end text-right',
  'bottom-left': 'bottom-2 left-2 items-start text-left',
  'top-right': 'top-2 right-2 items-end text-right',
  'top-left': 'top-2 left-2 items-start text-left',
}

export default function ConceptImage({
  alt,
  variant = 'badge',
  position = 'bottom-right',
  ...imageProps
}: ConceptImageProps) {
  const compact = variant === 'compact'
  const label = compact ? 'AI-generated' : 'AI-generated concept image'

  return (
    <>
      <Image {...imageProps} alt={`AI-generated concept illustration: ${alt}`} fill />

      <div
        className={`absolute z-10 flex flex-col gap-1.5 ${
          compact
            ? `max-w-[calc(100%-1rem)] ${compactPositionClass[position]}`
            : `max-w-[calc(100%-1.5rem)] ${positionClass[position]}`
        }`}
        title={CONCEPT_IMAGE_NOTICE}
        aria-label={CONCEPT_IMAGE_NOTICE}
        role="note"
      >
        <span
          className={`inline-flex items-center whitespace-nowrap rounded-md border border-cream/20 bg-charcoal/85 font-heading font-bold uppercase text-cream/90 shadow-[0_2px_10px_rgba(0,0,0,0.45)] backdrop-blur-sm ${
            compact
              ? 'gap-1 px-2 py-0.5 text-[9px] tracking-[0.1em]'
              : 'gap-1.5 px-2.5 py-1 text-[10px] tracking-[0.15em]'
          }`}
        >
          <HiSparkles className="shrink-0 text-dcs-gold" size={compact ? 11 : 12} aria-hidden="true" />
          {label}
        </span>

        {variant === 'caption' && (
          <span className="max-w-xs rounded-md bg-charcoal/75 px-2.5 py-1.5 font-body text-[11px] leading-snug text-cream/80 backdrop-blur-sm">
            This picture illustrates our vision. It does not show an actual ROTSTAR event, participant or sponsor.
          </span>
        )}
      </div>
    </>
  )
}
