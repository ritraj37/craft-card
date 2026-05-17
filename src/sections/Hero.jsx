import { motion } from 'framer-motion'
import { fadeUp, fadeIn, staggerContainer } from '../animations/variants'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Button from '../components/Button'
import { WHATSAPP_URL } from '../constants'

const floatingCards = [
  {
    top: '18%', left: '4%',
    src: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=300&q=80',
    rotate: '-8deg', delay: 0,
  },
  {
    top: '55%', left: '2%',
    src: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=300&q=80',
    rotate: '6deg', delay: 0.3,
  },
  {
    top: '15%', right: '4%',
    src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300&q=80',
    rotate: '9deg', delay: 0.15,
  },
  {
    top: '58%', right: '3%',
    src: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=300&q=80',
    rotate: '-6deg', delay: 0.45,
  },
]

export default function Hero() {
  const reveal = useScrollReveal()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-parchment via-cream to-cream"
    >
      {/* Soft radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blush/30 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-rose/10 blur-[100px]" />
      </div>

      {/* Floating card images — hidden on small screens */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: card.delay + 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: card.top,
            left: card.left,
            right: card.right,
            rotate: card.rotate,
          }}
          className="hidden lg:block w-36 xl:w-44 rounded-2xl overflow-hidden shadow-card animate-float"
        >
          <img src={card.src} alt="handmade card" className="w-full h-full object-cover aspect-[3/4]" />
        </motion.div>
      ))}

      {/* Hero content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-2xl mx-auto px-6 pt-28 pb-16"
      >
        {/* Tag */}
        <motion.span variants={fadeUp} className="tag-pill">
          ✦ Handmade &amp; Personalized
        </motion.span>

        {/* Main heading */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl font-serif text-ink leading-[1.1] mb-3"
        >
          Craft Card
        </motion.h1>

        {/* Script tagline */}
        <motion.p
          variants={fadeUp}
          className="font-script text-2xl md:text-3xl text-rose mb-6"
        >
          When Words Need Something Special
        </motion.p>

        {/* Body text */}
        <motion.p
          variants={fadeUp}
          className="text-ink/55 text-base md:text-lg leading-relaxed max-w-md mx-auto mb-10"
        >
          Handmade personalized cards crafted with love — for birthdays, anniversaries, and every moment that deserves to be remembered.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" variant="whatsapp">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order on WhatsApp
          </Button>
          <Button href="#gallery" variant="outline">
            View Gallery
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={fadeIn}
          className="mt-16 flex flex-col items-center gap-2 text-ink/30"
        >
          <span className="text-xs tracking-widest uppercase font-sans">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-ink/30 to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
