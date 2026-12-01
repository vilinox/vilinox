export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="container-x pt-12 pb-12 text-center md:pt-28 md:pb-20">
      {eyebrow && <p className="eyebrow text-primary">{eyebrow}</p>}
      <h1 className="headline-hero mt-3">{title}</h1>
      {description && (
        <p className="subhead mx-auto mt-6 max-w-3xl text-muted-foreground">{description}</p>
      )}
    </section>
  );
}
