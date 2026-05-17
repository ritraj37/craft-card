import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../animations/variants'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionTitle from '../components/SectionTitle'
import Card from '../components/Card'
import galleryItems from '../data/galleryItems'

export default function Gallery() {
  const reveal = useScrollReveal(0.1)

  return (
    <section id="gallery" className="section-padding bg-cream relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-blush/15 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          tag="Our Work"
          title="Every Card,"
          accent="a Little Masterpiece"
          subtitle="Handcrafted with premium materials, dried florals, and a whole lot of love."
        />

        <motion.div
          variants={staggerContainer}
          {...reveal}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5"
        >
          {galleryItems.map((item, i) => (
            <div
              key={item.id}
              className={i === 0 || i === 3 ? 'md:row-span-1' : ''}
            >
              <Card src={item.src} alt={item.alt} label={item.label} />
            </div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center text-ink/40 text-xs font-sans tracking-widest uppercase mt-10"
        >
          ✦ Every design is unique &amp; made to order ✦
        </motion.p>
      </div>
    </section>
  )
}
