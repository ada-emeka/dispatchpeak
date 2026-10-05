export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="prose">
      <h1>{title}</h1>
      <p className="post-date">Last updated: {updated}</p>
      {children}
    </article>
  );
}
