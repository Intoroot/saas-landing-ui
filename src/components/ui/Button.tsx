import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

const variants = {
  solid: 'bg-solid text-on-solid hover:bg-solid-hover',
  outline: 'border border-line-strong text-ink hover:bg-hover',
}
const base =
  'inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-medium whitespace-nowrap transition-[background-color,scale] duration-150 active:scale-[0.985] aria-disabled:cursor-default'

type Variant = { variant?: keyof typeof variants }

export const ButtonLink = ({ variant = 'solid', className = '', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & Variant) => (
  <a className={`${base} ${variants[variant]} ${className}`} {...rest} />
)

export const Button = ({ variant = 'solid', className = '', type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & Variant) => (
  <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest} />
)
