function SectionHeader({ label, title, subtitle, ghost }) {
  return (
    <div className="section-header">
      {ghost ? <span className="section-ghost">{ghost}</span> : null}
      <div className="section-headline">
        <p className="section-label">{label}</p>
        <h2>{title}</h2>
        {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
      </div>
      <div className="section-divider" aria-hidden="true">
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default SectionHeader;