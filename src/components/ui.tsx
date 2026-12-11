import { motion, type HTMLMotionProps } from 'motion/react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import type { Gradient, WorkCardData } from '../data/content'

export const EASE = [0.22, 1, 0.36, 1] as const

/** Fades and lifts its children into place when they scroll into view. */
export function Reveal({ children, delay = 0, y = 32, className, ...rest }: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  arrow?: boolean
  to?: string
  href?: string
  onClick?: () => void
  className?: string
}

/** Pill button. Primary is the accent fill; secondary is outlined. */
export function Button({ children, variant = 'primary', arrow = true, to, href, onClick, className = '' }: ButtonProps) {
  const cls = `btn btn--${variant} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <span className="btn__arrow" aria-hidden>→</span>}
    </>
  )
  if (to) return <Link className={cls} to={to}>{inner}</Link>
  if (href) {
    const external = href.startsWith('http')
    return <a className={cls} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{inner}</a>
  }
  return <button type="button" className={cls} onClick={onClick}>{inner}</button>
}

export function Tag({ label }: { label: string }) {
  return <span className="tag label">{label}</span>
}

export function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="metric">
      <p className="metric__value display-l">{value}</p>
      <p className="metric__label body-m muted">{label}</p>
    </div>
  )
}

export function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="meta-item">
      <p className="label muted">{label}</p>
      <p className="body-m">{value}</p>
    </div>
  )
}

export function CaseSection({ eyebrow, heading, body }: { eyebrow: string; heading: string; body: string }) {
  return (
    <Reveal className="case-section">
      <p className="label accent case-section__eyebrow">{eyebrow}</p>
      <div className="case-section__content">
        <h3 className="display-m">{heading}</h3>
        <p className="body-l muted">{body}</p>
      </div>
    </Reveal>
  )
}

/** Soft radial gradient used as image placeholders throughout the design. */
export function GradientFill({ gradient }: { gradient: Gradient }) {
  return <div className={`gradient gradient--${gradient}`} aria-hidden />
}

export function MediaFrame({ placeholder, caption, gradient = 'soft', src, fit = 'cover' }: { placeholder?: string; caption: string; gradient?: Gradient; src?: string; fit?: 'cover' | 'contain' }) {
  return (
    <Reveal className="media">
      <div className="media__frame">
        {src ? (
          <motion.img
            className="media__img"
            style={{ objectFit: fit }}
            src={src}
            alt={caption}
            loading="lazy"
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: EASE }}
          />
        ) : (
          <GradientFill gradient={gradient} />
        )}
        {placeholder && !src && <p className="label muted media__placeholder">{placeholder}</p>}
      </div>
      <p className="body-m muted">{caption}</p>
    </Reveal>
  )
}

/** Case study card: "large" (side-by-side) or "half" (stacked) — both from the WorkCard component in Figma. */
export function WorkCard({ data, size }: { data: WorkCardData; size: 'large' | 'half' }) {
  return (
    <Link to={`/work/${data.slug}`} className={`work-card work-card--${size}`}>
      <div className="work-card__media">
        {data.image ? <img src={data.image} alt="" loading="lazy" /> : <GradientFill gradient={data.gradient ?? 'blue'} />}
      </div>
      <div className="work-card__body">
        <div className="work-card__content">
          <div className="tags">{data.tags.map((t) => <Tag key={t} label={t} />)}</div>
          <h3 className="display-m">{data.title}</h3>
          <p className="body-m muted">{data.body}</p>
        </div>
        <div className="work-card__footer">
          <p className="label accent pre">{data.stat}</p>
          <span className="work-card__cta">Case study <span className="btn__arrow" aria-hidden>→</span></span>
        </div>
      </div>
    </Link>
  )
}
