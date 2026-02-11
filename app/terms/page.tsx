import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[rgb(var(--background))] text-primary">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <Link 
          href="/" 
          className="mb-8 inline-flex items-center text-sm text-accent hover:text-primary transition-colors"
        >
          ← Back to Home
        </Link>
        
        <h1 className="text-4xl font-medium tracking-tight mb-6">
          Terms of Service
        </h1>
        
        <div className="space-y-4 text-secondary">
          <p className="text-lg">
            Coming Soon
          </p>
          <p>
            The ARGOS Terms of Service are currently being finalized. In the meantime, 
            please review our disclaimer on the main page.
          </p>
          <p>
            For any questions, please contact us at{" "}
            <a 
              href="mailto:contact@argos-quant.com" 
              className="text-accent hover:text-primary transition-colors"
            >
              contact@argos-quant.com
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
