interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
}

export default function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
  glass = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center mb-16">
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-lg leading-8 text-slate-600">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {glass ? (
          <div className="glass-panel rounded-2xl p-8 md:p-12">
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
