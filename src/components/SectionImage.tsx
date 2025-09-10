import Image from 'next/image'
import { cn } from '@/lib/utils'

interface SectionImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
  sizes?: string
  aspectRatio?: 'video' | 'square' | 'portrait' | 'custom'
  customAspectRatio?: string
}

export default function SectionImage({
  src,
  alt,
  className,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  aspectRatio = 'video',
  customAspectRatio,
}: SectionImageProps) {
  const aspectClasses = {
    video: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    custom: customAspectRatio || 'aspect-video',
  }

  return (
    <div className={cn('relative overflow-hidden rounded-xl', aspectClasses[aspectRatio], className)}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500 hover:scale-105"
        sizes={sizes}
        priority={priority}
      />
    </div>
  )
}

