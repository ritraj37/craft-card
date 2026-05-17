import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../animations/variants'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionTitle from '../components/SectionTitle'
import testimonials from '../data/testimonials'

export default function Testimonials() {
  const reveal = useScrollReveal(0.1)

  return (
    <section id="testimonials" className="section-padding bg-cream relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blush/20 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          tag="Kind Words"
          title="People Who Felt"
          accent="the Difference"
          subtitle="Real stories from people who gave a Craft Card to someone they love."
        />

        <motion.div
          variants={staggerContainer}
          {...reveal}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map(({ id, name, location, text, rating, initial }) => (
            <motion.div
              key={id}
              variants={fadeUp}
              className="glass rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col gap-4"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: rating }).map((_, i) => (
                  <span key={i} className="text-rose text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-ink/65 text-sm leading-relaxed flex-1">
                <span className="font-script text-rose text-2xl leading-none mr-1">"</span>
                {text}
                <span className="font-script text-rose text-2xl leading-none ml-1">"</span>
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-sand/60">
                <div className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-bark font-serif font-semibold text-sm flex-shrink-0">
                  {initial}
                </div>
                <div>
                  <p className="text-ink font-medium text-sm font-sans">{name}</p>
                  <p className="text-ink/40 text-xs font-sans">{location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
