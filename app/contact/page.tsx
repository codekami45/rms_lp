'use client';

import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  const isFormConfigured = formspreeId && !formspreeId.includes('PLACEHOLDER');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!isFormConfigured) {
      e.preventDefault();
      alert('Contact form is not configured. Please email us directly at contact@argos-quant.com');
      return;
    }
    setIsSubmitting(true);
  };

  return (
    <main className="min-h-screen bg-[rgb(var(--background))] text-primary">
      <div className="mx-auto max-w-2xl px-6 py-24">
        <Link 
          href="/" 
          className="mb-8 inline-flex items-center text-sm text-accent hover:text-primary transition-colors"
        >
          ← Back to Home
        </Link>
        
        <h1 className="text-4xl font-medium tracking-tight mb-6">
          Contact Us
        </h1>
        
        <div className="space-y-6">
          <p className="text-secondary">
            Have questions about ARGOS? Want to learn more about quantitative risk management? 
            We're here to help.
          </p>

          {!isFormConfigured && (
            <div className="p-4 rounded-lg border border-[rgb(var(--warning))] bg-[rgb(var(--warning))] bg-opacity-10">
              <p className="text-sm text-[rgb(var(--warning))]">
                Form not configured. Please email us directly at: <a href="mailto:contact@argos-quant.com" className="underline">contact@argos-quant.com</a>
              </p>
            </div>
          )}

          <form 
            action={`https://formspree.io/f/${formspreeId || 'PLACEHOLDER'}`}
            method="POST"
            className="space-y-4"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full px-4 py-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              ></textarea>
            </div>

            <input type="hidden" name="_subject" value="ARGOS Contact Form Message" />

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-accent text-white font-medium hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-[rgb(var(--border))]">
            <h2 className="text-xl font-medium mb-4">Other Ways to Reach Us</h2>
            <div className="space-y-2 text-secondary">
              <p>
                Email:{" "}
                <a 
                  href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@argos-quant.com'}`}
                  className="text-accent hover:text-primary transition-colors"
                >
                  {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@argos-quant.com'}
                </a>
              </p>
              {process.env.NEXT_PUBLIC_DISCORD_URL && !process.env.NEXT_PUBLIC_DISCORD_URL.includes('PLACEHOLDER') && (
                <p>
                  Discord:{" "}
                  <a 
                    href={process.env.NEXT_PUBLIC_DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:text-primary transition-colors"
                  >
                    Join our community
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
