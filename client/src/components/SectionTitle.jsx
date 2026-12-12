// "— CLINICAL QUESTIONS, WIDER SYSTEMS." kicker above a large Syne heading.
export default function SectionTitle({ kicker, title, as: Tag = 'h2' }) {
  return (
    <header className="section-title">
      {kicker && <p className="kicker">— {kicker}</p>}
      <Tag className="display">{title}</Tag>
    </header>
  );
}
