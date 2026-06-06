export default function Home() {
  const faqs = [
    {
      q: "How does cancellation intent detection work?",
      a: "We analyze behavioral signals like login frequency drops, feature disengagement, and support ticket patterns to score each subscriber's churn risk in real time."
    },
    {
      q: "Which subscription platforms do you integrate with?",
      a: "SubSave connects via webhooks to Stripe, Chargebee, Recurly, and Lemon Squeezy. Setup takes under 10 minutes with no code required."
    },
    {
      q: "Can I customize the retention offers shown to users?",
      a: "Yes. You can create unlimited offer templates — discounts, pauses, plan downgrades — and our A/B testing engine automatically optimizes which offer wins."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Subscription Retention
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop subscription cancellations with{" "}
          <span className="text-[#58a6ff]">smart intervention</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Detect churn intent before it happens. Trigger personalized retention offers automatically and A/B test save strategies — all without writing a line of code.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Saving Subscribers — $18/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl bg-[#161b22] p-6">
          {[
            { value: "43%", label: "Avg. churn reduction" },
            { value: "2 min", label: "Webhook setup time" },
            { value: "3.8x", label: "ROI in first month" }
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{s.value}</div>
              <div className="text-xs text-[#6e7681] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl bg-[#161b22] p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$18</div>
          <div className="text-sm text-[#6e7681] mb-6">/month · billed monthly</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Unlimited subscribers tracked",
              "ML churn-risk scoring",
              "Personalized retention offers",
              "A/B testing engine",
              "Webhook integrations (Stripe, Chargebee, Recurly)",
              "Real-time retention dashboard",
              "Email + Slack alerts",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="border border-[#30363d] rounded-lg bg-[#161b22] p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} SubSave. All rights reserved.
      </footer>
    </main>
  );
}
