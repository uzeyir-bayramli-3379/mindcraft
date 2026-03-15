export const features = [
  {
    icon: "📡",
    title: "Multi-Source Data Ingestor",
    description:
      "Pull engagement signals from Slack, Discord, CRM, events, and product telemetry into one unified pipeline. No more spreadsheet juggling.",
  },
  {
    icon: "🔗",
    title: "AI Data Reconciliation",
    description:
      "Automatically match fragmented member identities across platforms so every touchpoint maps to a real person and a real account.",
  },
  {
    icon: "📊",
    title: "CFO-Ready Dashboard",
    description:
      "Revenue influence, retention lift, and participation trends—formatted for leadership reviews, board decks, and quarterly planning.",
  },
  {
    icon: "⚠️",
    title: "Churn Risk Alerts",
    description:
      "Surface disengagement patterns early. Know which accounts are going quiet before renewal conversations start.",
  },
  {
    icon: "📝",
    title: "Automated Insight Summaries",
    description:
      "Weekly AI-generated reports that distill community health into executive-ready briefs. Ship to Slack or email with one click.",
  },
];

export const steps = [
  {
    number: "01",
    title: "Connect Your Tools",
    description:
      "Link Slack, Discord, CRM, event platforms, and billing systems. LinkHive pulls signals automatically.",
  },
  {
    number: "02",
    title: "Reconcile Identities",
    description:
      "AI matches member profiles across platforms—turning fragmented handles into unified business identities.",
  },
  {
    number: "03",
    title: "View Revenue & Retention Insights",
    description:
      "See community-influenced revenue, at-risk accounts, lifecycle stages, and engagement trends in real time.",
  },
  {
    number: "04",
    title: "Export Leadership Summaries",
    description:
      "One-click weekly or monthly reports for founders, VPs, and CFOs. Ready for board decks and planning sessions.",
  },
];

export const metrics = [
  {
    label: "Community-Influenced Revenue",
    value: "$1.2M",
    trend: "+18%",
    trendDirection: "up" as const,
    description: "Revenue from accounts touched by community",
  },
  {
    label: "Mapped Members",
    value: "12,400",
    trend: "+340",
    trendDirection: "up" as const,
    description: "Unique identities reconciled across platforms",
  },
  {
    label: "At-Risk Accounts",
    value: "23",
    trend: "-5",
    trendDirection: "down" as const,
    description: "Accounts showing disengagement signals",
  },
  {
    label: "Weekly Summaries Sent",
    value: "48",
    trend: "+12",
    trendDirection: "up" as const,
    description: "Automated leadership reports delivered",
  },
  {
    label: "Member Lifecycle Movement",
    value: "1,890",
    trend: "+22%",
    trendDirection: "up" as const,
    description: "Members who advanced stages this quarter",
  },
  {
    label: "Engagement Score",
    value: "8.4/10",
    trend: "+0.6",
    trendDirection: "up" as const,
    description: "Aggregate community health metric",
  },
];

export const publicDataCards = [
  {
    icon: "🏢",
    title: "Industry Benchmark",
    description:
      "Compare your community engagement rates against industry-level benchmarks derived from public datasets.",
  },
  {
    icon: "🌍",
    title: "Regional Benchmark",
    description:
      "Understand how regional economic and demographic trends may influence your community composition and engagement.",
  },
  {
    icon: "📈",
    title: "SME Digital Maturity Context",
    description:
      "Gauge digital adoption levels across small and mid-size enterprises to contextualize your community's tech readiness.",
  },
];

export const faqs = [
  {
    question: "What is LinkHive?",
    answer:
      "LinkHive is a community intelligence platform that connects fragmented engagement signals from tools like Slack, Discord, CRM, and events into one clean, leadership-ready visibility layer. It helps you see revenue influence, retention trends, and participation health without manual reporting.",
  },
  {
    question: "Do I need to connect all my tools at once?",
    answer:
      "No. You can start with one or two data sources and expand over time. LinkHive is designed to grow with your community operations stack.",
  },
  {
    question: "What does identity reconciliation mean?",
    answer:
      "It means matching the same person across different platforms—so a Slack handle, a CRM contact, and an event attendee all map to one unified profile. This gives you accurate engagement and revenue attribution.",
  },
  {
    question: "Is the data on this landing page real?",
    answer:
      "No. The metrics and dashboard previews shown here are sample demo values designed to illustrate what LinkHive delivers. Real data appears once you connect your actual tools.",
  },
  {
    question: "How is opendata.az used?",
    answer:
      "Public datasets from opendata.az are used as contextual benchmarking and segmentation inspiration in the MVP—not as a source of live community event data.",
  },
  {
    question: "Who is LinkHive built for?",
    answer:
      "Community leaders, ecosystem builders, DevRel teams, operations managers, and founders who need to show leadership the business value of community-led efforts.",
  },
];

export const suggestedPrompts = [
  "How does LinkHive turn community activity into ROI visibility?",
  "What does identity reconciliation actually do?",
  "What would a founder see in the dashboard?",
  "How are churn-risk alerts useful?",
  "How is opendata.az used in this MVP?",
];
