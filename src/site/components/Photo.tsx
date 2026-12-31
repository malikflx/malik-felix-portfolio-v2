type Props = {
  src: string
  srcSet?: string
  sizes?: string
  width: number
  height: number
  alt: string
  className?: string
}

// Every photo on the site goes through here, so they all come out in the
// site's navy and cream (see .photo in site.css). Pass the original colors.
export default function Photo({ className, alt, ...image }: Props) {
  return (
    <div className={className ? `photo ${className}` : 'photo'}>
      <img {...image} alt={alt} loading="lazy" decoding="async" />
    </div>
  )
}
