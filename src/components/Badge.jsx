const VARIANT_CLASSES = {
  status: 'bg-accent-soft text-light-primary',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  error: 'bg-light-error-container text-light-on-error-container',
  neutral: 'bg-light-surface-container text-light-on-surface-variant',
}

export default function Badge({ children, variant = 'status', className = '' }) {
  const palette = VARIANT_CLASSES[variant] || VARIANT_CLASSES.status
  return (
    <span
      role="status"
      className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full shrink-0 ${palette} ${className}`}
    >
      <span className="font-label text-label-sm">{children}</span>
    </span>
  )
}
