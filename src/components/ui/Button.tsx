import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/format'

type Variant = 'solid' | 'gold' | 'outline' | 'light' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  arrow?: boolean
  full?: boolean
}

interface ButtonProps extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: never
  href?: never
}

interface LinkProps extends BaseProps {
  to: string
  href?: never
  onClick?: () => void
}

interface AnchorProps extends BaseProps {
  href: string
  to?: never
  onClick?: () => void
}

type Props = ButtonProps | LinkProps | AnchorProps

const variants: Record<Variant, string> = {
  solid: 'border-ink bg-ink text-ivory hover:border-olive hover:bg-olive',
  gold: 'border-gold bg-gold text-ink hover:border-ink hover:bg-ink hover:text-ivory',
  outline: 'border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-ivory',
  light: 'border-ivory/35 bg-transparent text-ivory hover:border-ivory hover:bg-ivory hover:text-ink',
  ghost: 'border-transparent bg-transparent text-ink hover:border-ink/30',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[9px] tracking-[0.2em]',
  md: 'px-6 py-3 text-[10px] tracking-[0.22em]',
  lg: 'px-8 py-4 text-[11px] tracking-[0.22em]',
}

export function Button(props: Props) {
  const { children, variant = 'solid', size = 'md', className, arrow = true, full } = props
  const classes = cn(
    'group inline-flex items-center justify-center gap-3 border font-semibold uppercase transition-all duration-500 ease-silk',
    variants[variant],
    sizes[size],
    full && 'w-full',
    'disabled:cursor-not-allowed disabled:opacity-40',
    className,
  )
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          size={14}
          strokeWidth={1.5}
          className="transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {content}
      </Link>
    )
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} target="_blank" rel="noreferrer noopener" className={classes} onClick={props.onClick}>
        {content}
      </a>
    )
  }

  const { variant: _variant, size: _size, className: _className, arrow: _arrow, full: _full, ...rest } =
    props as ButtonProps
  void _variant
  void _size
  void _className
  void _arrow
  void _full
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
