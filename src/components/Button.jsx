import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const variants = {
  primary:
    'bg-lime text-ink shadow-[0_0_0_1px_rgb(196_248_42/0.25),0_10px_30px_-10px_rgb(196_248_42/0.55)] hover:bg-[#d3ff4d]',
  ghost: 'border border-white/15 bg-white/[0.03] text-snow hover:border-white/30 hover:bg-white/[0.07]',
  // ink and outline are for the light panel
  ink: 'bg-ink text-paper hover:bg-black',
  outline: 'border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.04]',
}

const sizes = {
  md: 'min-h-12 px-6 text-[15px]',
  sm: 'min-h-10 px-4 text-sm',
}

// Router Link for `to`, new-tab <a> for external `href`, <button> otherwise
export default function Button({ to, href, variant = 'primary', size = 'md', arrow = false, className = '', children, ...props }) {
  const external = Boolean(href && /^https?:\/\//.test(href))
  const Arrow = external ? ArrowUpRight : ArrowRight
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${sizes[size]} ${variants[variant]} ${className}`

  const content = (
    <>
      {children}
      {arrow && (
        <Arrow
          aria-hidden="true"
          className={`size-4 transition-transform duration-200 ${external ? 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5' : 'group-hover:translate-x-1'}`}
        />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
