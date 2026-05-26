export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          For Technical Recruiters
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Analyze Coding Skills from{' '}
          <span className="text-[#58a6ff]">GitHub Profiles</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Stop guessing. Instantly scan any candidate&apos;s GitHub repositories, assess real code quality, and generate detailed skill reports — so you hire with confidence.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
        >
          Get Started — $16/mo
        </a>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-[#8b949e]">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">GitHub API</div>
            <div>Fetches real repos, commits &amp; languages automatically</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">Code Quality</div>
            <div>Static analysis scores across readability, structure &amp; patterns</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">Skill Reports</div>
            <div>Shareable PDF reports ready for your hiring team</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$16</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Unlimited GitHub profile scans</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Full code quality analysis reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Exportable PDF skill assessments</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Language &amp; framework detection</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Cancel anytime</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Start Analyzing Candidates
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Do candidates need to do anything?</h3>
            <p className="text-[#8b949e] text-sm">No. You only need their GitHub username. The tool fetches all public repository data automatically via the GitHub API — no candidate action required.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">What does the skill report include?</h3>
            <p className="text-[#8b949e] text-sm">Each report covers code quality scores, primary languages and frameworks, commit activity, project complexity, and an overall technical skill rating suitable for hiring decisions.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription?</h3>
            <p className="text-[#8b949e] text-sm">Yes, you can cancel anytime from your account dashboard. You&apos;ll retain access until the end of your current billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} GitHub Code Analyzer. All rights reserved.
      </footer>
    </main>
  )
}
