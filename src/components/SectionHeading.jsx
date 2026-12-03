import Reveal from './Reveal'

export default function SectionHeading({ title, text }) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-14">
      <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
    </Reveal>
  )
}
