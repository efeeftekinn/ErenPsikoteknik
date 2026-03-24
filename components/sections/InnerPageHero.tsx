type InnerPageHeroProps = {
  breadcrumb: string;
  title: string;
  lead: string;
};

export function InnerPageHero({ breadcrumb, title, lead }: InnerPageHeroProps) {
  return (
    <section className="inner-hero">
      <div className="container inner-hero__inner">
        <p className="text-caption inner-hero__breadcrumb">{breadcrumb}</p>
        <h1>{title}</h1>
        <p className="text-body-lg inner-hero__lead">{lead}</p>
      </div>
    </section>
  );
}

