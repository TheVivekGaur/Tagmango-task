import clsx from 'clsx'

type AvatarProps = {
  src: string
  alt: string
  className?: string
}

const Avatar = ({ src, alt, className }: AvatarProps) => (
  <img
    src={src}
    alt={alt}
    className={clsx(
      'rounded-full border border-[hsl(var(--border))] object-cover object-center',
      className,
    )}
    loading="lazy"
  />
)

export default Avatar
