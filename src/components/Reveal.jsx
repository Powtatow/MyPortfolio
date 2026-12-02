import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.23, 1, 0.32, 1]

// Rises its children into place once they scroll into view.
// Starts already readable (opacity 0.35), so nothing is blank if the observer never fires.
// Reduced motion: no animation at all.
export default function Reveal({ as = 'div', delay = 0, y = 16, children, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div
  return (
    <Tag
      initial={reduce ? false : { opacity: 0.35, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
