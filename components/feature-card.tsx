interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="glass-card group relative rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-indigo-50 flex items-center justify-center text-2xl shadow-sm group-hover:shadow-md transition-shadow duration-300">
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>
        </div>
      </div>
    </div>
  );
}
