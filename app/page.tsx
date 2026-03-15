import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Section from "@/components/section";
import FeatureCard from "@/components/feature-card";
import MetricCard from "@/components/metric-card";
import ChatWidget from "@/components/chat-widget";
import Footer from "@/components/footer";
import Button from "@/components/button";
import { features, steps, metrics, publicDataCards, faqs } from "@/lib/sample-data";

/* ───── Pain / Credibility Strip ───── */
const painPoints = [
  { icon: "📋", text: "Manual reporting burns hours every week" },
  { icon: "🔀", text: "Fragmented tools hide the real story" },
  { icon: "❓", text: "Unclear ROI makes budget conversations painful" },
  { icon: "🔒", text: "Leadership lacks visibility into community value" },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />

      {/* ── 1. Hero ── */}
      <Hero />

      {/* ── 2. Pain / Credibility Strip ── */}
      <section className="relative -mt-6 pb-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="glass-panel rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {painPoints.map((p, i) => (
              <div key={i} className="flex items-start gap-3 p-2">
                <span className="text-lg flex-shrink-0">{p.icon}</span>
                <span className="text-sm text-slate-600 leading-snug">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Features ── */}
      <Section
        id="features"
        title="Everything You Need to Show Community ROI"
        subtitle="LinkHive replaces fragmented spreadsheets and gut-feel reports with structured, leadership-ready intelligence."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>
      </Section>

      {/* ── 4. How It Works ── */}
      <Section
        id="how-it-works"
        title="How LinkHive Works"
        subtitle="Four steps from fragmented signals to leadership-ready visibility."
        className="bg-gradient-to-br from-slate-50/80 to-indigo-50/30"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 relative group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-3xl font-bold text-indigo-100 group-hover:text-indigo-200 transition-colors mb-4 font-mono">
                {step.number}
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-indigo-200" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ── 5. Dashboard Preview ── */}
      <Section
        id="dashboard"
        title="Dashboard Preview"
        subtitle="Sample metrics that illustrate what LinkHive delivers once your tools are connected."
      >
        <div className="glass-hero rounded-3xl p-8 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((m, i) => (
              <MetricCard key={i} {...m} />
            ))}
          </div>

          {/* Executive summary snapshot */}
          <div className="mt-8 glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Executive Summary Snapshot</h3>
                <p className="text-xs text-slate-500">Weekly automated report preview</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white/50 rounded-xl p-4 border border-slate-100/60">
                <div className="text-xs text-slate-500 mb-1">Top Insight</div>
                <div className="text-slate-800 font-medium">Enterprise accounts with active community members show 3.2x higher retention</div>
              </div>
              <div className="bg-white/50 rounded-xl p-4 border border-slate-100/60">
                <div className="text-xs text-slate-500 mb-1">Action Item</div>
                <div className="text-slate-800 font-medium">23 at-risk accounts need re-engagement within 14 days</div>
              </div>
              <div className="bg-white/50 rounded-xl p-4 border border-slate-100/60">
                <div className="text-xs text-slate-500 mb-1">Trend</div>
                <div className="text-slate-800 font-medium">Community-influenced pipeline grew 18% MoM across mid-market segment</div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 right-6 text-[10px] text-slate-400 tracking-wide uppercase">
            Sample data · Demo preview
          </div>
        </div>
      </Section>

      {/* ── 6. Public Data Context ── */}
      <Section
        id="data-source"
        title="Public Data Context"
        subtitle="Public datasets from opendata.az are used for contextual segmentation and benchmarking inspiration. Product metrics shown are sample demo values."
        className="bg-gradient-to-br from-slate-50/80 to-teal-50/30"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {publicDataCards.map((card, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-100 to-teal-50 flex items-center justify-center text-xl mb-4">
                {card.icon}
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">{card.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button
            variant="secondary"
            size="lg"
            href="https://opendata.az/en"
          >
            Explore Open Data
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </Button>
        </div>
      </Section>

      {/* ── 7. Q&A Assistant ── */}
      <Section
        id="ask-linkhive"
        title="Ask LinkHive"
        subtitle="Have questions about the product? Ask our AI assistant to learn how LinkHive turns community signals into business visibility."
      >
        <ChatWidget />
      </Section>

      {/* ── 8. FAQ ── */}
      <Section
        id="faq"
        title="Frequently Asked Questions"
        subtitle="Quick answers about LinkHive, data, and what you can expect."
        className="bg-gradient-to-br from-slate-50/80 to-indigo-50/20"
      >
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="glass-card rounded-2xl group"
            >
              <summary className="cursor-pointer px-6 py-5 text-base font-semibold text-slate-900 flex items-center justify-between list-none">
                {faq.question}
                <svg
                  className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </summary>
              <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* ── 9. Final CTA ── */}
      <section className="relative py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-200/15 rounded-full blur-3xl" />
        </div>
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <div className="glass-hero rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
              Ready to see your community&apos;s business impact?
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto">
              Stop guessing. Start showing leadership exactly how your community
              drives revenue, retention, and growth.
            </p>
            <Button variant="primary" size="lg" isLogin>
              Get Started
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Button>
          </div>
        </div>
      </section>

      {/* ── 10. Footer ── */}
      <Footer />
    </main>
  );
}
