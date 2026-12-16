type PageHeroProps = {
  label: string;
  title: string;
  lead?: string;
};

export function PageHero({ label, title, lead }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-graphite pb-16 pt-36">
      <div className="grid-overlay absolute inset-0 opacity-50" />
      <div className="container-site relative">
        <p className="section-label">{label}</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl">
          {title}
        </h1>
        {lead ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">{lead}</p> : null}
      </div>
    </section>
  );
}
