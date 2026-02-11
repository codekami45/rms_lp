import Link from "next/link";

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        
        <div className="space-y-4 text-secondary">
          <p className="text-lg">
            Coming Soon
          </p>
          <p>
            ARGOS Quant System complies with GDPR/RGPD. Your data is your property.
          </p>
          <p>
            The complete Privacy Policy is currently being finalized and will be 
            published here soon.
          </p>
          <p className="mt-6">
            <strong className="text-primary">Key Principles:</strong>
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Your trading data is your property</li>
            <li>We process data locally in your session</li>
            <li>Full GDPR/RGPD compliance</li>
            <li>You can export or delete your data at any time</li>
            <li>We do not sell individual user data</li>
          </ul>
          <p className="mt-6">
            For privacy inquiries, please contact us at{" "}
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
