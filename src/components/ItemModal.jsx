import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Badge from './Badge'

export default function ItemModal({
  isOpen,
  onClose,
  image,
  fallbackIcon = 'image',
  title,
  subtitle,
  subtitleClassName = 'font-body text-body-sm text-light-on-surface-variant',
  badgeLabel,
  badgeVariant = 'status',
  notes,
  actions = [],
  primaryAction,
  secondaryAction,
  tertiaryAction,
  onEdit,
  onDelete,
  deleting = false,
}) {
  const actionList =
    actions.length > 0
      ? actions
      : [
          primaryAction && { ...primaryAction, variant: 'primary' },
          secondaryAction && { ...secondaryAction, variant: 'secondary' },
          tertiaryAction && { ...tertiaryAction, variant: 'secondary' },
        ].filter(Boolean)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    setConfirmDelete(false)
    setImgError(false)
  }, [isOpen, title, image])

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="anim-modal-backdrop fixed inset-0 z-50 bg-light-on-surface/35 flex items-center justify-center p-gutter-md lg:p-gutter-xl overflow-y-auto"
    >
      <div className="anim-modal-surface w-full max-w-xl max-h-[90vh] rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-[0_20px_50px_rgba(26,28,30,0.16)] overflow-y-auto flex flex-col my-auto">
        {/* Larger Preview Image */}
        <div className="relative aspect-[16/9] w-full bg-light-surface-container flex items-center justify-center shrink-0">
          {image && !imgError ? (
            <img
              src={image}
              alt={`${title} preview`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span
              className="material-symbols-outlined text-[42px] text-light-outline"
              aria-hidden="true"
            >
              {fallbackIcon}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface hover:bg-light-surface-container-lowest shadow-[0_2px_8px_rgba(26,28,30,0.12)] transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Modal Content & Action Buttons */}
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2
                id="detail-modal-title"
                className="font-display text-headline-lg text-light-on-surface"
              >
                {title}
              </h2>
              {subtitle && <span className={subtitleClassName}>{subtitle}</span>}
            </div>
            {badgeLabel && <Badge variant={badgeVariant}>{badgeLabel}</Badge>}
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {notes || 'No additional notes yet.'}
          </p>

          {/* Action Buttons */}
          <footer className="pt-gutter-md border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-gutter-sm">
            {confirmDelete ? (
              <div className="w-full flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-light-error">
                  Delete &ldquo;{title}&rdquo; permanently?
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => setConfirmDelete(false)}
                    className="inline-flex items-center justify-center rounded px-gutter-md py-gutter-sm bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container transition-colors duration-state-change"
                  >
                    <span className="font-label text-label-lg">Cancel</span>
                  </button>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => onDelete?.()}
                    className="inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-light-error text-light-on-error hover:opacity-90 disabled:opacity-60 transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      delete
                    </span>
                    <span className="font-label text-label-lg">
                      {deleting ? 'Deleting...' : 'Confirm Delete'}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {actionList.map((action, index) => {
                    const isPrimary = action.variant === 'primary' || index === 0
                    const buttonClasses = isPrimary
                      ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container'

                    if (action.href) {
                      return (
                        <a
                          key={action.label}
                          href={action.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change ${buttonClasses}`}
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            {action.icon}
                          </span>
                          <span className="font-label text-label-lg">{action.label}</span>
                        </a>
                      )
                    }

                    return (
                      <button
                        key={action.label}
                        type="button"
                        disabled={action.disabled}
                        onClick={action.onClick}
                        className={`inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change ${buttonClasses}`}
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isPrimary ? '' : 'text-light-primary'
                          }`}
                          aria-hidden="true"
                        >
                          {action.icon}
                        </span>
                        <span className="font-label text-label-lg">{action.label}</span>
                      </button>
                    )
                  })}
                </div>

                {(onEdit || onDelete) && (
                  <div className="flex items-center gap-gutter-xs">
                    {onEdit && (
                      <button
                        type="button"
                        onClick={onEdit}
                        className="inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-sm py-gutter-sm text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          edit
                        </span>
                        <span className="font-label text-label-lg">Edit</span>
                      </button>
                    )}

                    {onDelete && (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-sm py-gutter-sm text-light-error hover:bg-light-error-container/50 transition-colors duration-state-change"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          delete
                        </span>
                        <span className="font-label text-label-lg">Delete</span>
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </footer>
        </div>
      </div>
    </div>,
    document.body
  )
}
