export default function PageHero({ eyebrow, title, children, className = '' }) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </section>
  )
}
