type Feature = {
  title: string;
  description: string;
};

type FeatureGridProps = {
  features: Feature[];
};

export function FeatureGrid({ features }: FeatureGridProps) {
  return (
    <div className="grid gap-6">
      {features.map(({ title, description }) => (
        <article
          key={title}
          className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 shadow-inner"
        >
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
        </article>
      ))}
    </div>
  );
}
