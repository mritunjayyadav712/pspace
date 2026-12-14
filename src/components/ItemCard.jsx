import { useState } from 'react'

export default function ItemCard({
  image,
  alt,
  title,
  subtitle,
  fallbackIcon = 'image',
  completed = false,
  footerLeft,
  footerRight,
  onClick,
  className = '',
}) {
  const [imgError, setImgError] = useState(false)

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onClick()
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`group h-full rounded-lg overflow-hidden border border-light-outline-variant/40 shadow-[0_2px_10px_rgba(26,28,30,0.04)] hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(26,28,30,0.07)] transition-all duration-surface-enter ease-surface-enter flex flex-col cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
        completed
          ? 'bg-light-surface-container-low opacity-60 hover:opacity-85'
          : 'bg-light-surface-container-lowest'
      } ${className}`}
    >
      <div className="aspect-[16/10] w-full bg-light-surface-container overflow-hidden flex items-center justify-center">
        {image && !imgError ? (
          <img
            src={image}
            alt={alt || title}
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-surface-enter ease-surface-enter ${
              completed ? 'grayscale-[55%] group-hover:grayscale-[25%]' : ''
            }`}
          />
        ) : (
          <span
            className="material-symbols-outlined text-[32px] text-light-outline"
            aria-hidden="true"
          >
            {fallbackIcon}
          </span>
        )}
      </div>
      <div className="p-gutter-md flex flex-col justify-between gap-gutter-sm flex-1">
        <div className="flex flex-col gap-gutter-xs">
          <h2
            className={`font-title text-title-sm transition-colors duration-state-change ${
              completed
                ? 'text-light-on-surface-variant'
                : 'text-light-on-surface group-hover:text-light-primary'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {subtitle}
            </p>
          )}
        </div>
        {(footerLeft || footerRight) && (
          <div className="flex items-center justify-between gap-gutter-xs">
            {footerLeft}
            {footerRight}
          </div>
        )}
      </div>
    </article>
  )
}
