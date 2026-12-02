import { motion } from 'framer-motion'

export function AnimatedLogo() {
  return (
    <motion.div
      className="alogo"
      initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.1 }}
      whileHover={{ rotate: [0, -4, 4, -2, 0], transition: { duration: 0.7 } }}
    >
      <svg className="alogo-ring" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="97" />
      </svg>
      <div className="alogo-orbiter" aria-hidden="true"><span /></div>
      <motion.img
        src="/images/logo.jpg"
        alt="Foto Bumbar logo — bumbar na fotoaparatu"
        width="1536"
        height="1536"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="alogo-flash" aria-hidden="true" />
    </motion.div>
  )
}

export function MiniLogo() {
  return (
    <span className="mini-logo">
      <img src="/images/logo.jpg" alt="" width="40" height="40" />
    </span>
  )
}
