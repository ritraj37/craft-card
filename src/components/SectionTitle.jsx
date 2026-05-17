export default function SectionTitle({ tag, title, accent, subtitle, center = true }) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
      {tag && <span className="tag-pill">{tag}</span>}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-ink leading-tight mb-3">
        {title}
        {accent && (
          <span className="block font-script text-rose font-normal mt-1">{accent}</span>
        )}
      </h2>
      {subtitle && (
        <p className="text-ink/55 text-sm md:text-base max-w-lg mx-auto leading-relaxed mt-4">
          {subtitle}
        </p>
      )}
    </div>
  )
}
