import Link from "next/link";

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-[rgb(var(--background))] text-primary">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <Link 
          href="/" 
          className="mb-8 inline-flex items-center text-sm text-accent hover:text-primary transition-colors"
        >
          ← Back to Home
        </Link>
        
        <h1 className="text-4xl font-medium tracking-tight mb-8">
          Legal Disclaimer
        </h1>
        
        <div className="space-y-6 text-secondary leading-relaxed">
          <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
            <h2 className="text-xl font-medium text-primary mb-4">
              Educational Software Classification
            </h2>
            <p>
              ARGOS Quant System is educational simulation software for risk management 
              training. It does not constitute financial advice, investment recommendations, 
              or portfolio management services under MiFID II or Spanish CNMV regulations.
            </p>
          </div>

          <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
            <h2 className="text-xl font-medium text-primary mb-4">
              Mathematical Calculations Only
            </h2>
            <p>
              All calculations performed by ARGOS are mathematical models based on user-defined 
              parameters and historical data. These calculations are provided for educational 
              purposes only. ARGOS does not execute trades, access broker accounts, or provide 
              buy/sell signals.
            </p>
          </div>

          <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
            <h2 className="text-xl font-medium text-primary mb-4">
              No Performance Guarantees
            </h2>
            <p>
              Past simulated results do not guarantee future performance. Trading financial 
              instruments involves significant risk of capital loss. The probability of profit 
              or loss depends on many factors beyond position sizing, including market conditions, 
              trading strategy, execution quality, and individual trader behavior.
            </p>
          </div>

          <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
            <h2 className="text-xl font-medium text-primary mb-4">
              User Responsibility
            </h2>
            <p>
              The user is solely responsible for all trading decisions. ARGOS provides 
              recommended position sizes based on mathematical calculations, but these are 
              recommendations only. The trader must evaluate all recommendations and make 
              independent decisions about every trade.
            </p>
          </div>

          <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
            <h2 className="text-xl font-medium text-primary mb-4">
              No Access to Funds
            </h2>
            <p>
              ARGOS does not hold, manage, custody, or have any access to user funds. 
              All trading is executed directly by the user through their chosen broker. 
              ARGOS is a standalone calculator and educational tool.
            </p>
          </div>

          <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
            <h2 className="text-xl font-medium text-primary mb-4">
              Seek Independent Advice
            </h2>
            <p>
              Before making any investment decisions, users should seek independent financial 
              advice from a qualified professional licensed in their jurisdiction. ARGOS is 
              not a substitute for professional financial advice.
            </p>
          </div>

          <div className="mt-8 p-4 border-l-4 border-accent bg-[rgb(var(--surface))]">
            <p className="text-sm">
              <strong className="text-primary">Jurisdiction:</strong> ARGOS Quant System 
              operates in compliance with Spanish CNMV regulations and EU MiFID II directives. 
              This software is classified as an educational tool, not a financial service.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
