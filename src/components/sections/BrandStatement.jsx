import './BrandStatement.css';

export default function BrandStatement() {
  return (
    <section className="brand-statement">
      <div className="brand-statement__inner">
        <div className="brand-statement__rule" />
        <blockquote className="brand-statement__quote">
          Manila Meets<br />
          Los Angeles
        </blockquote>
        <div className="brand-statement__rule" />
      </div>

      <div className="brand-statement__pillars container">
        {[
          { label: 'Material First', desc: 'Heavy-gauge fabrics engineered to outlast trends.' },
          { label: 'Limited Runs', desc: 'Every drop is capped. Once it\'s gone, it\'s gone.' },
          { label: 'Manila Made', desc: 'Designed and produced locally, with intention.' },
        ].map((p) => (
          <div key={p.label} className="brand-statement__pillar">
            <h4>{p.label}</h4>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
