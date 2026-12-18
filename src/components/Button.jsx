import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-ink text-paper border-ink hover:bg-brand hover:text-ink',
  secondary: 'bg-transparent text-ink border-ink hover:bg-blush',
  brand: 'bg-brand text-ink border-ink hover:bg-ink hover:text-paper',
  light: 'bg-paper text-ink border-paper hover:bg-blush hover:border-blush',
  outlineLight: 'bg-transparent text-paper border-paper/40 hover:border-paper',
}

// Router Link for `to`, new-tab <a> for external `href`, <button> otherwise
export default function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 px-5 font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:\/\//.test(href)
    return (
      <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
