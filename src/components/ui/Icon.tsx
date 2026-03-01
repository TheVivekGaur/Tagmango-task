import clsx from 'clsx'

type IconName =
  | 'back'
  | 'info'
  | 'fire'
  | 'bell'
  | 'check'
  | 'lock'
  | 'dots'
  | 'comment'
  | 'smile'
  | 'pin'
  | 'play'
  | 'sun'
  | 'moon'

type IconProps = {
  name: IconName
  className?: string
}

const iconClass = 'size-5 shrink-0'

const Icon = ({ name, className }: IconProps) => {
  switch (name) {
    case 'back':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <path d="M14.5 6.5L9 12l5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'info':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <circle cx="12" cy="12" r="8.75" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 10.25v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="7.75" r="1" fill="currentColor" />
        </svg>
      )
    case 'fire':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <path d="M12.25 3.75c.85 2.07.31 3.34-.39 4.48-.57.92-.84 1.67-.53 2.62.39-.41.91-.67 1.58-.67 1.55 0 2.81 1.41 2.81 3.16 0 2.3-1.71 4.16-3.82 4.16s-3.82-1.86-3.82-4.16c0-2.27 1.08-3.66 2.29-5.05.83-.95 1.63-1.88 1.88-4.54Z" fill="currentColor" />
        </svg>
      )
    case 'bell':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <path d="M12 5a4.5 4.5 0 0 0-4.5 4.5v2.25c0 .8-.26 1.58-.74 2.22L5.5 15.75h13l-1.26-1.78a3.78 3.78 0 0 1-.74-2.22V9.5A4.5 4.5 0 0 0 12 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M10.25 17.5c.2 1.05.93 1.75 1.75 1.75s1.55-.7 1.75-1.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'check':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <circle cx="12" cy="12" r="8.5" fill="currentColor" />
          <path d="M8.75 12.1 11 14.35l4.5-4.6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'lock':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={clsx(iconClass, className)}>
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2.75A3.75 3.75 0 0 0 8.25 6.5V9H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1.25V6.5A3.75 3.75 0 0 0 12 2.75Zm2.25 6.25V6.5a2.25 2.25 0 0 0-4.5 0V9h4.5Z" />
        </svg>
      )
    case 'dots':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <circle cx="6.5" cy="12" r="1.5" fill="currentColor" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <circle cx="17.5" cy="12" r="1.5" fill="currentColor" />
        </svg>
      )
    case 'comment':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <path d="M6.5 7.5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5.25L9 19.25V16.5H6.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'smile':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <circle cx="12" cy="12" r="8.75" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="9.5" cy="10.5" r=".8" fill="currentColor" />
          <circle cx="14.5" cy="10.5" r=".8" fill="currentColor" />
          <path d="M8.7 14c.7 1.15 1.85 1.75 3.3 1.75s2.6-.6 3.3-1.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'pin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <path d="m8.75 9.5 5.75-5.75M7.5 16.5l6.75-6.75 2.25 2.25L9.75 18.75l-2.25.75.75-2.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'play':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <circle cx="12" cy="12" r="10" fill="white" fillOpacity=".35" />
          <path d="m10 8.75 5.5 3.25L10 15.25v-6.5Z" fill="white" />
        </svg>
      )
    case 'sun':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 3.75v2.2M12 18.05v2.2M5.95 5.95l1.56 1.56M16.49 16.49l1.56 1.56M3.75 12h2.2M18.05 12h2.2M5.95 18.05l1.56-1.56M16.49 7.51l1.56-1.56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'moon':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={clsx(iconClass, className)}>
          <path d="M15.7 3.75a8.5 8.5 0 1 0 4.55 14.65A8 8 0 1 1 15.7 3.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    default:
      return null
  }
}

export default Icon
