import { motion } from 'framer-motion'
import { scaleIn } from '../animations/variants'

export default function Card({ src, alt, label }) {
  return (
    <motion.div
      variants={scaleIn}
      className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-sand shadow-soft cursor-pointer"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-mocha/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      {/* Label */}
      {label && (
        <span className="absolute bottom-4 left-4 text-cream text-xs font-sans font-medium tracking-widest uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
          {label}
        </span>
      )}
    </motion.div>
  )
}
