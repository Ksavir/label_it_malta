/**
 * SectionHead — magazine-style heading block.
 * `split` adds a side-by-side layout with a `dek` on the right.
 */
export default function SectionHead({
  kicker,
  title,
  dek,
  split = false,
  trailing,
  children,
}) {
  return (
    <header className={`section-head${split ? ' section-head--split' : ''}`}>
      <div>
        {kicker && <p className="section-num">{kicker}</p>}
        {title && <h2 className="title">{title}</h2>}
        {children}
      </div>
      {dek && <p className="section-dek">{dek}</p>}
      {trailing}
    </header>
  );
}
