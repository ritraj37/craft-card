import { motion } from 'framer-motion'
import { fadeLeft, fadeRight, staggerContainer, fadeUp } from '../animations/variants'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { WHATSAPP_URL } from '../constants'

const stats = [
  { value: '500+', label: 'Cards Made' },
  { value: '100%', label: 'Handmade'   },
  { value: '5★',   label: 'Rated'      },
]

export default function About() {
  const reveal = useScrollReveal()

  return (
    <section id="about" className="section-padding bg-parchment relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blush/20 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Image side */}
        <motion.div
          variants={fadeLeft}
          {...reveal}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-card">
            <img
              src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=85"
              alt="Craft Card maker crafting a handmade card"
              className="w-full h-full object-cover"
            />
            {/* Overlay tint */}
            <div className="absolute inset-0 bg-gradient-to-t from-mocha/20 to-transparent" />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-5 -right-5 glass rounded-2xl px-5 py-4 shadow-card"
          >
            <p className="font-script text-bark text-lg leading-none">made with</p>
            <p className="font-serif text-2xl text-rose">love ♥</p>
          </motion.div>
        </motion.div>

        {/* Text side */}
        <motion.div variants={staggerContainer} {...reveal}>
          <motion.div variants={fadeRight}>
            <SectionTitle
              tag="Our Story"
              title="More Than Just"
              accent="a Card"
              center={false}
            />
          </motion.div>

          <motion.p variants={fadeRight} className="text-ink/65 leading-relaxed mb-4 text-base">
            Craft Card creates handmade personalized cards for people who want to express emotions in a special way. Every card is crafted with love and customized for your loved ones.
          </motion.p>
          <motion.p variants={fadeRight} className="text-ink/65 leading-relaxed mb-8 text-base">
            We believe a handmade card carries more warmth than anything printed by a machine. Each piece is cut, folded, and assembled by hand using premium paper, dried florals, and thoughtful details that make every card one of a kind.
          </motion.p>

          {/* Stats */}
          <motion.div variants={fadeUp} className="flex gap-6 mb-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-2xl text-bark font-semibold">{value}</p>
                <p className="text-xs text-ink/50 font-sans tracking-wide mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeRight}>
            <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" variant="primary">
              Start Your Order
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
