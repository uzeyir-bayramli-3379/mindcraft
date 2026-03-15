import Button from "./button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl animate-float" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-fade-in">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50/80 border border-indigo-100/60 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-xs font-medium text-indigo-700">
              Community Intelligence Platform
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.1]">
            Turn community activity into{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 bg-clip-text text-transparent">
              business visibility
            </span>
          </h1>

          {/* Supporting copy */}
          <p className="mt-6 text-lg leading-8 text-slate-600 max-w-2xl mx-auto">
            LinkHive connects fragmented engagement signals from Slack, Discord,
            CRM, and events into one clean, leadership-ready surface. See
            revenue influence, retention trends, and participation health—without
            the manual reporting.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" isLogin>
              Get Started
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Button>
            <Button variant="secondary" size="lg" href="#dashboard">
              See Sample Dashboard
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Floating hero panel */}
        <div className="mt-16 mx-auto max-w-4xl animate-fade-in-up">
          <div className="glass-hero rounded-3xl p-8 relative overflow-hidden">
            <div className="grid grid-cols-3 gap-4">
              <div className="glass-card rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-slate-900">$1.2M</div>
                <div className="text-xs text-slate-500 mt-1">Revenue Influenced</div>
              </div>
              <div className="glass-card rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-slate-900">12.4K</div>
                <div className="text-xs text-slate-500 mt-1">Members Mapped</div>
              </div>
              <div className="glass-card rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-slate-900">8.4/10</div>
                <div className="text-xs text-slate-500 mt-1">Health Score</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="h-24 rounded-xl bg-gradient-to-br from-indigo-50/80 to-white/50 border border-indigo-100/40 flex items-center justify-center">
                <div className="flex items-end gap-1.5 h-14">
                  {[40, 65, 45, 80, 60, 90, 75].map((h, i) => (
                    <div
                      key={i}
                      className="w-4 rounded-t-md bg-gradient-to-t from-indigo-500 to-indigo-300 transition-all duration-500"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="h-24 rounded-xl bg-gradient-to-br from-teal-50/80 to-white/50 border border-teal-100/40 flex items-center justify-center px-4">
                <div className="w-full">
                  <div className="flex justify-between text-xs text-slate-500 mb-2">
                    <span>Retention</span>
                    <span className="text-emerald-600 font-medium">94%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100">
                    <div className="w-[94%] h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
            {/* Demo label */}
            <div className="absolute bottom-3 right-4 text-[10px] text-slate-400 tracking-wide uppercase">
              Sample data · Demo preview
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
