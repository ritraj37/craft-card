import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../animations/variants'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionTitle from '../components/SectionTitle'
import steps from '../data/steps'

export default function HowItWorks() {
  const reveal = useScrollReveal(0.15)

  return (
    <section id="how-it-works" className="section-padding bg-parchment relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-rose/10 blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          tag="The Process"
          title="Simple Steps,"
          accent="Magical Results"
          subtitle="Getting your perfect handmade card is as easy as sending a message."
        />

        <motion.div
          variants={staggerContainer}
          {...reveal}
          className="grid sm:grid-cols-3 gap-6 md:gap-8 relative"
        >
          {/* Connector line — desktop only */}
          <div className="hidden sm:block absolute top-12 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-blush via-rose/50 to-blush z-0" />

          {steps.map(({ id, number, icon, title, description }) => (
            <motion.div
              key={id}
              variants={fadeUp}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              {/* Icon circle */}
              <div className="w-24 h-24 rounded-full bg-cream border-2 border-blush shadow-soft flex flex-col items-center justify-center mb-6 group-hover:border-rose group-hover:shadow-glow transition-all duration-300">
                <span className="text-3xl mb-0.5">{icon}</span>
                <span className="text-[10px] font-sans font-medium text-rose/70 tracking-widest">{number}</span>
              </div>

              {/* Card */}
              <div className="glass rounded-2xl px-6 py-6 shadow-soft w-full group-hover:shadow-card transition-all duration-300">
                <h3 className="font-serif text-lg text-ink mb-2">{title}</h3>
                <p className="text-ink/55 text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
