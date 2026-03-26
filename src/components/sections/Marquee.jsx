import './Marquee.css';

const ITEMS = [
  'FW25 Now Live',
  'Free Shipping ₱2,500+',
  'Manila-Made',
  'Limited Quantities',
  'Concrete & Shadow',
];

export default function Marquee() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="marquee-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
