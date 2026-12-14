import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import TmdbSearchBox from './TmdbSearchBox'

export default function AddEditItemModal({
  isOpen,
  onClose,
  title,
  fields,
  initialValues,
  submitLabel = 'Save Item',
  enableTmdbSearch = false,
  onSubmit,
}) {
  const [values, setValues] = useState(initialValues || {})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setValues(initialValues || {})
      setError('')
      setSaving(false)
    }
  }, [isOpen, initialValues])

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, saving])

  if (!isOpen) return null

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!values.title?.trim() || saving) return
    setSaving(true)
    setError('')
    try {
      await onSubmit(values)
      onClose()
    } catch (err) {
      setError(err.message || 'Unable to save item. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-edit-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && !saving) onClose()
      }}
      className="anim-modal-backdrop fixed inset-0 z-50 bg-light-on-surface/35 flex items-center justify-center p-gutter-md lg:p-gutter-xl overflow-y-auto"
    >
      <div className="anim-modal-surface w-full max-w-lg max-h-[90vh] rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-[0_20px_50px_rgba(26,28,30,0.16)] overflow-hidden flex flex-col my-auto">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant/30 flex items-center justify-between shrink-0">
          <h2
            id="add-edit-modal-title"
            className="font-display text-headline-lg text-light-on-surface"
          >
            {title}
          </h2>
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col min-h-0 flex-1 overflow-hidden">
          <div className="p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto flex-1">
            {enableTmdbSearch && (
              <TmdbSearchBox
                onSelect={(movie) =>
                  setValues((prev) => ({
                    ...prev,
                    title: movie.title || prev.title,
                    image_url: movie.posterUrl || prev.image_url,
                    notes: movie.overview || prev.notes,
                    link: movie.link || prev.link,
                  }))
                }
              />
            )}

            {error && (
              <div
                role="alert"
                className="rounded bg-light-error-container text-light-on-error-container px-gutter-md py-gutter-sm font-body text-body-sm"
              >
                {error}
              </div>
            )}

            {fields.map((field) => (
              <label key={field.name} className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  {field.label}
                </span>
                {field.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    required={field.required}
                    placeholder={field.placeholder}
                    value={values[field.name] ?? ''}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className="w-full rounded bg-light-surface-container-low border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
                  />
                ) : field.type === 'select' ? (
                  <select
                    value={values[field.name] ?? field.options[0]?.value}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className="w-full rounded bg-light-surface-container-low border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
                  >
                    {field.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || 'text'}
                    required={field.required}
                    placeholder={field.placeholder}
                    value={values[field.name] ?? ''}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className="w-full rounded bg-light-surface-container-low border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
                  />
                )}
              </label>
            ))}
          </div>

          <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant/30 flex items-center justify-end gap-gutter-sm shrink-0 bg-light-surface-container-lowest">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="inline-flex items-center justify-center rounded px-gutter-md py-gutter-sm bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">Cancel</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center rounded px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">
                {saving ? 'Saving...' : submitLabel}
              </span>
            </button>
          </footer>
        </form>
      </div>
    </div>,
    document.body
  )
}
