import { cn } from '../utils/cn'

export default function Button({ children, href, variant = 'primary', className, ...props }) {
  const base = [
    'relative inline-flex items-center justify-center gap-2',
    'px-8 py-3.5 rounded-full text-sm font-sans font-medium tracking-wide',
    'transition-all duration-300 overflow-hidden group',
  ].join(' ')

  const variants = {
    primary: [
      'bg-bark text-cream shadow-card',
      'hover:bg-mocha hover:shadow-glow hover:-translate-y-0.5',
    ].join(' '),
    outline: [
      'border-2 border-bark text-bark bg-transparent',
      'hover:bg-bark hover:text-cream hover:-translate-y-0.5',
    ].join(' '),
    whatsapp: [
      'bg-[#25D366] text-white shadow-card',
      'hover:bg-[#1ebe5d] hover:shadow-glow hover:-translate-y-0.5',
    ].join(' '),
    ghost: 'text-bark hover:text-mocha underline underline-offset-4',
  }

  const shimmer = (
    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none" />
  )

  const Tag = href ? 'a' : 'button'

  return (
    <Tag href={href} className={cn(base, variants[variant], className)} {...props}>
      {shimmer}
      {children}
    </Tag>
  )
}
