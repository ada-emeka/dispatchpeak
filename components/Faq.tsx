export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((f) => (
        <details className="faq-item" key={f.q}>
          <summary className="faq-question">
            {f.q}
            <span className="faq-icon" aria-hidden="true">+</span>
          </summary>
          <div className="faq-answer">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
