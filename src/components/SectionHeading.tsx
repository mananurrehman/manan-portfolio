export default function SectionHeading({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="heading">
      <div className="eyebrow">{tag}</div>
      <h2>{title}</h2>
    </div>
  );
}
