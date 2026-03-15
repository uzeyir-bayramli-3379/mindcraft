import Button from "./button";

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200/60 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-400 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                </svg>
              </div>
              <span className="text-base font-bold text-slate-900">LinkHive</span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed">
              Community intelligence and ROI visibility for leaders who need
              clarity, not more dashboards.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Product
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#features" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">How It Works</a></li>
              <li><a href="#dashboard" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Dashboard Preview</a></li>
              <li><a href="#ask-linkhive" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Ask LinkHive</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://opendata.az/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-500 hover:text-indigo-600 transition-colors"
                >
                  Open Data Source
                </a>
              </li>
              <li><a href="#faq" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-200/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 text-center md:text-left">
            © {new Date().getFullYear()} LinkHive. All rights reserved. Product metrics shown are
            sample demo values. Public data context sourced from{" "}
            <a
              href="https://opendata.az/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 hover:text-indigo-600 underline decoration-indigo-200 hover:decoration-indigo-400 transition-colors"
            >
              opendata.az
            </a>
            .
          </p>
          <Button variant="primary" size="sm" isLogin>
            Get Started
          </Button>
        </div>
      </div>
    </footer>
  );
}
