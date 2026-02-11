'use client';

import { useState } from 'react';
import Navigation from './components/Navigation';
import {
  Shield,
  TrendingUp,
  Target,
  Brain,
  MessageCircle,
  Monitor,
  Building,
  BookOpen,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);

  const foundersClubUrl = process.env.NEXT_PUBLIC_FOUNDERS_CLUB_URL || 'PLACEHOLDER';
  const shouldShowEmailForm = foundersClubUrl.includes('PLACEHOLDER');
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  const isFormConfigured = formspreeId && !formspreeId.includes('PLACEHOLDER');

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldShowEmailForm) {
      e.preventDefault();
      setShowEmailForm(true);
      // Scroll to waitlist section
      const waitlistSection = document.getElementById('waitlist');
      if (waitlistSection) {
        waitlistSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToHowItWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const section = document.getElementById('how-it-works');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ background: 'rgb(var(--background))', color: 'rgb(var(--foreground))' }}>
      <Navigation />

      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Floating formulas background */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="floating-formula" style={{ top: '10%', left: '10%', animationDelay: '0s' }}>
            f* = p - q/b
          </div>
          <div className="floating-formula" style={{ top: '20%', right: '15%', animationDelay: '2s' }}>
            P(θ|data) ∝ L(data|θ)·P(θ)
          </div>
          <div className="floating-formula" style={{ bottom: '20%', left: '15%', animationDelay: '4s' }}>
            σ(x) = 1/(1+e^-x)
          </div>
          <div className="floating-formula" style={{ bottom: '30%', right: '10%', animationDelay: '6s' }}>
            E[log(X)] = p·log(1+f·b) + q·log(1-f)
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="text-sm font-mono mb-4" style={{ color: 'rgb(var(--accent))' }}>
            Quantitative Risk Management Simulator
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            The math your broker won't teach you
          </h1>
          <div className="text-lg md:text-xl mb-8 leading-relaxed" style={{ color: 'rgb(var(--muted))' }}>
            <p className="mb-4">
              You know the feeling. A losing streak hits. Your sizing grows. The rules you set for yourself disappear. 
              And the account you spent months building gets destroyed in one session.
            </p>
            <p className="mb-4">
              ARGOS quantifies your blind spots — tilt, revenge trading, overconfidence, fear — and calculates your 
              optimal position size before every trade. Not after the damage is done. Before.
            </p>
          </div>
          <p className="text-2xl font-bold mb-8">
            Maximum growth. Minimum probability of ruin. That's the sweet spot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={shouldShowEmailForm ? '#waitlist' : foundersClubUrl}
              onClick={handleCtaClick}
              className="px-8 py-4 rounded-lg font-semibold text-lg transition-all"
              style={{ 
                background: 'rgb(var(--accent))', 
                color: 'rgb(var(--background))',
              }}
            >
              Join the Founders Club →
            </a>
            <a
              href="#how-it-works"
              onClick={scrollToHowItWorks}
              className="px-8 py-4 rounded-lg font-semibold text-lg transition-all"
              style={{ 
                border: '1px solid rgb(var(--border))',
                color: 'rgb(var(--foreground))',
              }}
            >
              See How It Works ↓
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROBLEM STATEMENT */}
      <section className="py-20 px-4" style={{ background: 'rgb(var(--surface))' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Nobody Cares About Your Capital
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-3">The Industry Lie</h3>
                <p style={{ color: 'rgb(var(--muted))' }}>
                  Trading gurus sell you strategies. Brokers sell you leverage. Signal services sell you entries. 
                  But nobody — absolutely nobody — sells you a system to protect your capital. Because your losses 
                  are their revenue.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">The Pattern You Know Too Well</h3>
                <p style={{ color: 'rgb(var(--muted))' }}>
                  You tell yourself "I'll risk 2% per trade." Then a losing streak hits. You double your size to recover. 
                  You skip your stop loss "just this once." Three hours later, you're staring at a blown account wondering 
                  what happened. This isn't a strategy problem. It's a risk management problem. And no journal, spreadsheet, 
                  or YouTube video will fix it.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">The Prop Firm Graveyard</h3>
                <p style={{ color: 'rgb(var(--muted))' }}>
                  90-95% of prop firm evaluations end in failure. Not because traders can't find good entries — but because 
                  they violate drawdown rules in moments of emotional pressure. You paid €500 for a funded account evaluation. 
                  You blew it in week 2. Sound familiar?
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">What's Actually Missing</h3>
                <p style={{ color: 'rgb(var(--muted))' }}>
                  Trading journals analyze what went wrong AFTER you lose money. Free calculators give you a number for ONE trade. 
                  Guru courses teach you chart patterns but ignore your psychology. ARGOS is the only tool that combines adaptive 
                  position sizing + real-time behavioral analysis + mathematical edge estimation. Before every trade. Not after.
                </p>
              </div>
            </div>

            {/* Sweet Spot Diagram */}
            <div className="flex items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full max-w-md">
                <defs>
                  <linearGradient id="growthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: 'rgb(var(--accent))', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: 'rgb(var(--accent))', stopOpacity: 0.8 }} />
                  </linearGradient>
                  <linearGradient id="ruinGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: 'rgb(var(--secondary))', stopOpacity: 0.8 }} />
                    <stop offset="100%" style={{ stopColor: 'rgb(var(--secondary))', stopOpacity: 0.3 }} />
                  </linearGradient>
                </defs>
                
                {/* Axes */}
                <line x1="50" y1="250" x2="350" y2="250" stroke="rgb(var(--border))" strokeWidth="2" />
                <line x1="50" y1="250" x2="50" y2="50" stroke="rgb(var(--border))" strokeWidth="2" />
                
                {/* Growth curve (exponential up) */}
                <path
                  d="M 50 250 Q 100 220, 150 180 T 250 100 T 350 50"
                  fill="none"
                  stroke="url(#growthGradient)"
                  strokeWidth="3"
                />
                
                {/* P(Ruin) curve (exponential down) */}
                <path
                  d="M 50 80 Q 100 120, 150 160 T 250 220 T 350 250"
                  fill="none"
                  stroke="url(#ruinGradient)"
                  strokeWidth="3"
                />
                
                {/* Intersection point */}
                <circle cx="180" cy="170" r="8" fill="rgb(var(--accent))" />
                <text x="190" y="155" fill="rgb(var(--foreground))" fontSize="14" fontWeight="bold">
                  ARGOS optimizes here
                </text>
                
                {/* Labels */}
                <text x="360" y="255" fill="rgb(var(--muted))" fontSize="12">Position Size</text>
                <text x="10" y="45" fill="rgb(var(--muted))" fontSize="12">Value</text>
                <text x="320" y="40" fill="rgb(var(--accent))" fontSize="12" fontWeight="bold">Growth</text>
                <text x="300" y="270" fill="rgb(var(--secondary))" fontSize="12" fontWeight="bold">P(Ruin)</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURES */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Three Engines. One System.
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {/* SAFE Engine */}
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <Shield className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <h3 className="text-2xl font-bold mb-2">Conservative Protection</h3>
              <div className="text-xs font-mono mb-4" style={{ color: 'rgb(var(--secondary))' }}>
                SAFE ENGINE
              </div>
              <p className="mb-4" style={{ color: 'rgb(var(--muted))' }}>
                Adaptive Kelly Criterion at the 10th percentile. Designed for capital preservation. When conditions 
                deteriorate, SAFE reduces your recommended position automatically.
              </p>
              <div className="text-sm font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                For: Capital Protection
              </div>
            </div>

            {/* DYNAMIC Engine */}
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <TrendingUp className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <h3 className="text-2xl font-bold mb-2">Controlled Aggression</h3>
              <div className="text-xs font-mono mb-4" style={{ color: 'rgb(var(--secondary))' }}>
                DYNAMIC ENGINE
              </div>
              <p className="mb-4" style={{ color: 'rgb(var(--muted))' }}>
                Bayesian-updated Kelly at the 25th-50th percentile. Optimizes position sizing based on your real-time 
                edge estimation. Grows with your performance, contracts with your risk.
              </p>
              <div className="text-sm font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                For: Active Trading
              </div>
            </div>

            {/* SNIPER Engine */}
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <Target className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <h3 className="text-2xl font-bold mb-2">High-Conviction Opportunities</h3>
              <div className="text-xs font-mono mb-4" style={{ color: 'rgb(var(--secondary))' }}>
                SNIPER ENGINE
              </div>
              <p className="mb-4" style={{ color: 'rgb(var(--muted))' }}>
                Bullet-based system using only verified profits (House Money). Three operations per bullet, automatic reset. 
                Your original capital is never at risk in SNIPER mode.
              </p>
              <div className="text-sm font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                For: Proven Edge
              </div>
            </div>
          </div>

          {/* Behavioral Layer & Coach */}
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {/* Ψ Behavioral Layer */}
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <Brain className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <h3 className="text-2xl font-bold mb-2">Your Blind Spots, Quantified</h3>
              <div className="text-xs font-mono mb-4" style={{ color: 'rgb(var(--secondary))' }}>
                Ψ BEHAVIORAL LAYER
              </div>
              <p className="mb-4" style={{ color: 'rgb(var(--muted))' }}>
                ARGOS detects your tilt before you do. Six behavioral factors — revenge trading, losing streaks, euphoria, 
                excessive drawdown, trade speed, and overconfidence — are quantified in real-time. When cognitive biases kick in, 
                your recommended sizing contracts automatically. The math protects you from yourself.
              </p>
              <div className="text-sm font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                Innovation: Behavioral Science × Mathematics
              </div>
            </div>

            {/* ARGOS Coach */}
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <MessageCircle className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <h3 className="text-2xl font-bold mb-2">Your Risk Companion</h3>
              <div className="text-xs font-mono mb-4" style={{ color: 'rgb(var(--secondary))' }}>
                ARGOS COACH
              </div>
              <p className="mb-4" style={{ color: 'rgb(var(--muted))' }}>
                A deterministic coaching system built into the platform. The Coach monitors your session, alerts you to 
                behavioral patterns, and guides you through high-pressure moments with pre-defined protocols. Not AI-generated 
                advice — mathematically-triggered, legally-reviewed interventions based on YOUR rules.
              </p>
              <div className="text-sm font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                Coming in MVP
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS */}
      <section id="how-it-works" className="py-20 px-4" style={{ background: 'rgb(var(--surface))' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto"
                   style={{ background: 'rgb(var(--accent))', color: 'rgb(var(--background))' }}>
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Configure</h3>
              <p style={{ color: 'rgb(var(--muted))' }}>
                Set your risk parameters — account size, maximum drawdown tolerance, preferred aggressiveness level, 
                and trading mode (Market Type, Prop Firm, or Binary Options simulator).
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto"
                   style={{ background: 'rgb(var(--accent))', color: 'rgb(var(--background))' }}>
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Calculate</h3>
              <p style={{ color: 'rgb(var(--muted))' }}>
                Before each trade, ARGOS runs your parameters through the three-engine system with Bayesian inference 
                and behavioral analysis. You receive your recommended position size in seconds.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto"
                   style={{ background: 'rgb(var(--accent))', color: 'rgb(var(--background))' }}>
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Trade With Confidence</h3>
              <p style={{ color: 'rgb(var(--muted))' }}>
                Execute your trade knowing the math is on your side. ARGOS tracks your session, adapts to your evolving 
                performance, and updates recommendations in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SOCIAL PROOF */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Built on Proven Mathematics
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg text-center" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <div className="text-5xl font-bold mb-4" style={{ color: 'rgb(var(--accent))' }}>1956</div>
              <h3 className="text-xl font-bold mb-2">Kelly Criterion</h3>
              <p className="text-sm mb-2" style={{ color: 'rgb(var(--muted))' }}>J.L. Kelly Jr.</p>
              <p style={{ color: 'rgb(var(--muted))' }}>
                Optimal position sizing for maximum long-term growth
              </p>
            </div>
            <div className="p-6 rounded-lg text-center" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <div className="text-5xl font-bold mb-4" style={{ color: 'rgb(var(--accent))' }}>1763</div>
              <h3 className="text-xl font-bold mb-2">Bayesian Inference</h3>
              <p className="text-sm mb-2" style={{ color: 'rgb(var(--muted))' }}>Rev. Thomas Bayes</p>
              <p style={{ color: 'rgb(var(--muted))' }}>
                Updating probability estimates with new evidence
              </p>
            </div>
            <div className="p-6 rounded-lg text-center" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <div className="text-5xl font-bold mb-4" style={{ color: 'rgb(var(--accent))' }}>1979</div>
              <h3 className="text-xl font-bold mb-2">Behavioral Finance</h3>
              <p className="text-sm mb-2" style={{ color: 'rgb(var(--muted))' }}>Kahneman & Tversky</p>
              <p style={{ color: 'rgb(var(--muted))' }}>
                Quantifying cognitive biases in decision-making
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHO IS IT FOR */}
      <section className="py-20 px-4" style={{ background: 'rgb(var(--surface))' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Built For Traders Who Take Risk Seriously
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--background))', border: '1px solid rgb(var(--border))' }}>
              <Monitor className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <div className="text-xs font-mono mb-2" style={{ color: 'rgb(var(--accent))' }}>PRIMARY</div>
              <h3 className="text-xl font-bold mb-3">Day Traders (Market Type)</h3>
              <p style={{ color: 'rgb(var(--muted))' }}>
                Forex, futures, crypto, stocks — one system for all markets. ARGOS adapts Kelly calculations to each 
                asset's characteristics. Stop using the same position size for EUR/USD and Bitcoin.
              </p>
            </div>
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--background))', border: '1px solid rgb(var(--border))' }}>
              <Building className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <div className="text-xs font-mono mb-2" style={{ color: 'rgb(var(--accent))' }}>HIGH VALUE</div>
              <h3 className="text-xl font-bold mb-3">Prop Firm Traders</h3>
              <p style={{ color: 'rgb(var(--muted))' }}>
                90-95% failure rate in evaluations, mostly from drawdown violations. ARGOS dynamically sizes your positions 
                to maximize the probability of passing your challenge while never violating drawdown limits. Compatible with 
                FTMO, Topstep, FundedNext, and Apex.
              </p>
            </div>
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--background))', border: '1px solid rgb(var(--border))' }}>
              <BookOpen className="w-12 h-12 mb-4" style={{ color: 'rgb(var(--accent))' }} />
              <div className="text-xs font-mono mb-2" style={{ color: 'rgb(var(--accent))' }}>EDUCATIONAL</div>
              <h3 className="text-xl font-bold mb-3">Serious Learners</h3>
              <p style={{ color: 'rgb(var(--muted))' }}>
                New to trading? ARGOS's simulation mode lets you practice risk management with virtual capital using the 
                same mathematical engines used by quant funds. Build discipline before risking real money.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: COMPETITIVE DIFFERENTIATION */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Not Another Trading Journal
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full" style={{ border: '1px solid rgb(var(--border))' }}>
              <thead>
                <tr style={{ background: 'rgb(var(--surface))' }}>
                  <th className="p-4 text-left font-bold">Feature</th>
                  <th className="p-4 text-left font-bold">Trading Journals</th>
                  <th className="p-4 text-left font-bold">Free Calculators</th>
                  <th className="p-4 text-left font-bold" style={{ color: 'rgb(var(--accent))' }}>ARGOS</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">Position Sizing</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Post-trade analysis</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Static one-time calc</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>Dynamic pre-trade, Bayesian-updated</td>
                </tr>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">Kelly Criterion</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>None</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Basic (no inference)</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>Full Kelly + 10th percentile conservative</td>
                </tr>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">Behavioral Detection</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Self-reported tags</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>None</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>6-factor quantitative (Ψ function)</td>
                </tr>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">Prop Firm Optimization</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Basic rule tracking</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>None</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>Dynamic sizing within challenge limits</td>
                </tr>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">Binary Options Support</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>None</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>None</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>Full simulator with MT19937 PRNG</td>
                </tr>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">Mathematical Engine</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Expectancy only</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Kelly or Monte Carlo</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>Kelly + Bayesian + Monte Carlo + Ψ behavioral</td>
                </tr>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">Account Survival Optimization</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Not addressed</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Not addressed</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>Mathematically optimized (min P(Ruin))</td>
                </tr>
                <tr style={{ borderTop: '1px solid rgb(var(--border))' }}>
                  <td className="p-4 font-semibold">When It Helps</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>After you lose money</td>
                  <td className="p-4" style={{ color: 'rgb(var(--muted))' }}>Before one trade</td>
                  <td className="p-4" style={{ color: 'rgb(var(--accent))' }}>Before every trade, in real-time</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-8 text-center" style={{ color: 'rgb(var(--muted))' }}>
            Based on analysis of 47+ competitors including Edgewonk, TradeZella, TraderSync, TradesViz, FX Replay, 
            Journalytix, TradeFuse, and Tradesyncer. Some competitors implement Kelly Criterion or Bayesian inference 
            individually. No competitor combines Kelly + Bayesian inference + quantitative behavioral modulation (Ψ) 
            as an integrated pre-trade system.
          </p>
        </div>
      </section>

      {/* SECTION 8: FOUNDERS CLUB PRICING */}
      <section className="py-20 px-4" style={{ background: 'rgb(var(--surface))' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-sm font-mono mb-4" style={{ color: 'rgb(var(--accent))' }}>
              We're building ARGOS in public. Here's how you can be part of it.
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join the Founders Club
            </h2>
            <p className="max-w-3xl mx-auto text-lg" style={{ color: 'rgb(var(--muted))' }}>
              ARGOS is currently in active MVP development, targeting launch in 2026. The Founders Club is our early 
              access community — a way for traders who believe in mathematical risk management to participate in the 
              project from day one. Your support directly funds development, and in return, you get early access, input 
              on features, and guaranteed benefits when the full platform launches.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Tier 1 */}
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--background))', border: '1px solid rgb(var(--border))' }}>
              <h3 className="text-2xl font-bold mb-2">Risk-Aware</h3>
              <div className="text-4xl font-bold mb-4" style={{ color: 'rgb(var(--accent))' }}>
                €5<span className="text-lg font-normal">/month</span>
              </div>
              <ul className="space-y-2 mb-6" style={{ color: 'rgb(var(--muted))' }}>
                <li>• Access to the SAFE engine calculator (when ready)</li>
                <li>• Educational content on risk management</li>
                <li>• Community access (Discord)</li>
                <li>• Development updates & roadmap visibility</li>
                <li className="font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                  REWARD: 30% discount on SaaS subscription at launch (locked for life)
                </li>
              </ul>
              <a
                href={shouldShowEmailForm ? '#waitlist' : foundersClubUrl}
                onClick={handleCtaClick}
                className="block w-full py-3 rounded-lg font-semibold text-center transition-all"
                style={{ 
                  background: 'rgb(var(--accent))', 
                  color: 'rgb(var(--background))',
                }}
              >
                Join the Founders Club →
              </a>
            </div>

            {/* Tier 2 */}
            <div className="p-6 rounded-lg relative" style={{ background: 'rgb(var(--background))', border: '2px solid rgb(var(--accent))' }}>
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded text-xs font-bold"
                   style={{ background: 'rgb(var(--accent))', color: 'rgb(var(--background))' }}>
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2">Edge-Seeker</h3>
              <div className="text-4xl font-bold mb-4" style={{ color: 'rgb(var(--accent))' }}>
                €15<span className="text-lg font-normal">/month</span>
              </div>
              <ul className="space-y-2 mb-6" style={{ color: 'rgb(var(--muted))' }}>
                <li>• Everything in Risk-Aware</li>
                <li>• SAFE + DYNAMIC engine access</li>
                <li>• Behavioral analysis reports (Ψ)</li>
                <li>• Session tracking & reports</li>
                <li>• Priority feedback channel</li>
                <li className="font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                  REWARD: 50% discount on SaaS subscription at launch (locked for life)
                </li>
              </ul>
              <a
                href={shouldShowEmailForm ? '#waitlist' : foundersClubUrl}
                onClick={handleCtaClick}
                className="block w-full py-3 rounded-lg font-semibold text-center transition-all"
                style={{ 
                  background: 'rgb(var(--accent))', 
                  color: 'rgb(var(--background))',
                }}
              >
                Join the Founders Club →
              </a>
            </div>

            {/* Tier 3 */}
            <div className="p-6 rounded-lg" style={{ background: 'rgb(var(--background))', border: '1px solid rgb(var(--border))' }}>
              <h3 className="text-2xl font-bold mb-2">System-Builder</h3>
              <div className="text-4xl font-bold mb-4" style={{ color: 'rgb(var(--accent))' }}>
                €30<span className="text-lg font-normal">/month</span>
              </div>
              <ul className="space-y-2 mb-6" style={{ color: 'rgb(var(--muted))' }}>
                <li>• Everything in Edge-Seeker</li>
                <li>• Full engine suite (SAFE + DYNAMIC + SNIPER)</li>
                <li>• Prop Firm optimization mode</li>
                <li>• Multi-asset configuration</li>
                <li>• 1-on-1 onboarding session with the founder</li>
                <li className="font-semibold" style={{ color: 'rgb(var(--accent))' }}>
                  REWARD: 70% discount on SaaS subscription at launch (locked for life) + Lifetime "Founder" badge
                </li>
              </ul>
              <a
                href={shouldShowEmailForm ? '#waitlist' : foundersClubUrl}
                onClick={handleCtaClick}
                className="block w-full py-3 rounded-lg font-semibold text-center transition-all"
                style={{ 
                  background: 'rgb(var(--accent))', 
                  color: 'rgb(var(--background))',
                }}
              >
                Join the Founders Club →
              </a>
            </div>
          </div>

          {/* Rewards Box */}
          <div className="p-8 rounded-lg mb-8" style={{ background: 'rgb(var(--background))', border: '1px solid rgb(var(--accent))' }}>
            <h3 className="text-2xl font-bold mb-4">Founder Rewards (Why Join Now?)</h3>
            <ul className="space-y-2" style={{ color: 'rgb(var(--muted))' }}>
              <li>• Early supporters lock in permanent discounted rates on the full SaaS platform</li>
              <li>• Direct influence on feature development and priorities</li>
              <li>• Access to beta versions before public release</li>
              <li>• Lifetime "Founder" status — visible in your profile and community</li>
              <li>• The earlier you join, the bigger the discount you keep forever</li>
            </ul>
          </div>

          <p className="text-sm text-center" style={{ color: 'rgb(var(--muted))' }}>
            The Founders Club is a community membership supporting active development. It is NOT a subscription to a 
            finished product. Full SaaS platform launches in 2026. All Founders Club members receive their locked discount 
            automatically upon launch.
          </p>
        </div>
      </section>

      {/* EMAIL CAPTURE FORM (if needed) */}
      {shouldShowEmailForm && (
        <section id="waitlist" className="py-20 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="p-8 rounded-lg" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <h2 className="text-3xl font-bold mb-4 text-center">Join the Waitlist</h2>
              <p className="text-center mb-6" style={{ color: 'rgb(var(--muted))' }}>
                Be the first to know when ARGOS launches. No spam, just updates on development progress.
              </p>
              {!isFormConfigured && (
                <div className="mb-4 p-4 rounded-lg" style={{ background: 'rgb(var(--warning)/0.1)', border: '1px solid rgb(var(--warning))', color: 'rgb(var(--warning))' }}>
                  <p className="text-sm">Form not configured. Set NEXT_PUBLIC_FORMSPREE_ID environment variable.</p>
                </div>
              )}
              <form
                action={`https://formspree.io/f/${formspreeId || 'PLACEHOLDER'}`}
                method="POST"
                className="space-y-4"
                onSubmit={(e) => {
                  if (!isFormConfigured) {
                    e.preventDefault();
                    alert('Form is not configured. Please contact the administrator.');
                  }
                }}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-lg"
                  style={{ 
                    background: 'rgb(var(--background))', 
                    border: '1px solid rgb(var(--border))',
                    color: 'rgb(var(--foreground))'
                  }}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-3 rounded-lg"
                  style={{ 
                    background: 'rgb(var(--background))', 
                    border: '1px solid rgb(var(--border))',
                    color: 'rgb(var(--foreground))'
                  }}
                />
                <input type="hidden" name="_subject" value="ARGOS Founders Club Signup" />
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg font-semibold transition-all"
                  style={{ 
                    background: 'rgb(var(--accent))', 
                    color: 'rgb(var(--background))',
                  }}
                >
                  Join the Founders Club
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 9: FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {/* FAQ 1 */}
            <div className="rounded-lg overflow-hidden" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <button
                onClick={() => toggleFaq(0)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <span className="font-semibold">Is ARGOS a trading bot or signal service?</span>
                {openFaq === 0 ? (
                  <ChevronUp className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                ) : (
                  <ChevronDown className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                )}
              </button>
              {openFaq === 0 && (
                <div className="px-6 pb-6" style={{ color: 'rgb(var(--muted))' }}>
                  No. ARGOS is a risk management simulator and educational tool. It calculates recommended position sizes 
                  based on your parameters and performance data. It does not execute trades, access your broker account, 
                  or provide buy/sell signals.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="rounded-lg overflow-hidden" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <button
                onClick={() => toggleFaq(1)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <span className="font-semibold">Do I need to connect my broker?</span>
                {openFaq === 1 ? (
                  <ChevronUp className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                ) : (
                  <ChevronDown className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                )}
              </button>
              {openFaq === 1 && (
                <div className="px-6 pb-6" style={{ color: 'rgb(var(--muted))' }}>
                  Not for the current version. ARGOS works as a standalone calculator. You input your trade parameters 
                  and receive position sizing recommendations. Broker API integration for automated data import is planned 
                  for future versions.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="rounded-lg overflow-hidden" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <button
                onClick={() => toggleFaq(2)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <span className="font-semibold">What makes ARGOS different from a trading journal?</span>
                {openFaq === 2 ? (
                  <ChevronUp className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                ) : (
                  <ChevronDown className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                )}
              </button>
              {openFaq === 2 && (
                <div className="px-6 pb-6" style={{ color: 'rgb(var(--muted))' }}>
                  Trading journals analyze your trades after the fact. ARGOS intervenes before you place a trade by 
                  calculating the optimal position size using Kelly Criterion, Bayesian inference, and behavioral analysis. 
                  It's the difference between a post-mortem and a pre-flight checklist.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="rounded-lg overflow-hidden" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <button
                onClick={() => toggleFaq(3)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <span className="font-semibold">Is ARGOS financial advice?</span>
                {openFaq === 3 ? (
                  <ChevronUp className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                ) : (
                  <ChevronDown className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                )}
              </button>
              {openFaq === 3 && (
                <div className="px-6 pb-6" style={{ color: 'rgb(var(--muted))' }}>
                  No. ARGOS is educational software that performs mathematical calculations based on user-defined parameters. 
                  It is not authorized to provide financial advice under MiFID II regulations. All trading decisions remain 
                  entirely the responsibility of the user. See our full disclaimer below.
                </div>
              )}
            </div>

            {/* FAQ 5 */}
            <div className="rounded-lg overflow-hidden" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <button
                onClick={() => toggleFaq(4)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <span className="font-semibold">What markets does ARGOS support?</span>
                {openFaq === 4 ? (
                  <ChevronUp className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                ) : (
                  <ChevronDown className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                )}
              </button>
              {openFaq === 4 && (
                <div className="px-6 pb-6" style={{ color: 'rgb(var(--muted))' }}>
                  ARGOS supports forex, futures, cryptocurrencies, and stocks through the Market Type mode. It also 
                  includes specialized modes for Prop Firm evaluations (FTMO, Topstep, FundedNext, Apex) and a Binary 
                  Options training simulator.
                </div>
              )}
            </div>

            {/* FAQ 6 */}
            <div className="rounded-lg overflow-hidden" style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))' }}>
              <button
                onClick={() => toggleFaq(5)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <span className="font-semibold">How is my data handled?</span>
                {openFaq === 5 ? (
                  <ChevronUp className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                ) : (
                  <ChevronDown className="w-5 h-5" style={{ color: 'rgb(var(--accent))' }} />
                )}
              </button>
              {openFaq === 5 && (
                <div className="px-6 pb-6" style={{ color: 'rgb(var(--muted))' }}>
                  Your trading data is your property. ARGOS processes data locally in your session. We comply fully with 
                  GDPR/RGPD. You can export or delete your data at any time. We do not sell individual user data.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FOOTER */}
      <footer className="py-12 px-4" style={{ background: 'rgb(var(--surface))', borderTop: '1px solid rgb(var(--border))' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            {/* Column 1: ARGOS */}
            <div>
              <div className="text-2xl font-bold mb-4">ARGOS</div>
              <p className="text-sm" style={{ color: 'rgb(var(--muted))' }}>
                Quantitative risk management for retail traders.
              </p>
            </div>

            {/* Column 2: Product */}
            <div>
              <h4 className="font-bold mb-3">Product</h4>
              <ul className="space-y-2 text-sm" style={{ color: 'rgb(var(--muted))' }}>
                <li><a href="#features" className="hover:underline">Features</a></li>
                <li><a href="#pricing" className="hover:underline">Pricing</a></li>
                <li><a href="#how-it-works" className="hover:underline">How It Works</a></li>
                <li><a href="#faq" className="hover:underline">FAQ</a></li>
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div>
              <h4 className="font-bold mb-3">Resources</h4>
              <ul className="space-y-2 text-sm" style={{ color: 'rgb(var(--muted))' }}>
                <li><a href="/blog" className="hover:underline">Blog (Coming Soon)</a></li>
                <li><a href="/docs" className="hover:underline">Documentation (Coming Soon)</a></li>
                <li><a href={process.env.NEXT_PUBLIC_DISCORD_URL || '#'} className="hover:underline">Discord Community</a></li>
                <li><a href={foundersClubUrl} className="hover:underline">Founders Club</a></li>
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div>
              <h4 className="font-bold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm" style={{ color: 'rgb(var(--muted))' }}>
                <li><a href="/terms" className="hover:underline">Terms of Service</a></li>
                <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
                <li><a href="/disclaimer" className="hover:underline">Disclaimer</a></li>
              </ul>
            </div>

            {/* Column 5: Connect */}
            <div>
              <h4 className="font-bold mb-3">Connect</h4>
              <ul className="space-y-2 text-sm" style={{ color: 'rgb(var(--muted))' }}>
                <li><a href={process.env.NEXT_PUBLIC_DISCORD_URL || '#'} className="hover:underline">Discord</a></li>
                <li><a href={process.env.NEXT_PUBLIC_TWITTER_URL || '#'} className="hover:underline">Twitter/X</a></li>
                <li><a href="mailto:contact@argos-quant.com" className="hover:underline">contact@argos-quant.com</a></li>
              </ul>
            </div>
          </div>

          {/* PERSISTENT DISCLAIMER */}
          <div className="mb-8 p-6 rounded-lg text-xs leading-relaxed"
               style={{ 
                 background: 'rgb(var(--background))', 
                 border: '1px solid rgb(var(--border))',
                 color: 'rgb(var(--muted))'
               }}>
            <strong className="block mb-2">Legal Disclaimer:</strong>
            ARGOS Quant System is educational simulation software for risk management training. It does not constitute 
            financial advice, investment recommendations, or portfolio management services. All calculations are mathematical 
            models for educational purposes. Past simulated results do not guarantee future performance. Trading financial 
            instruments involves significant risk of capital loss. The user is solely responsible for all trading decisions. 
            ARGOS does not hold, manage, or have access to user funds.
          </div>

          {/* Copyright */}
          <div className="text-center text-sm pt-8" style={{ color: 'rgb(var(--muted))', borderTop: '1px solid rgb(var(--border))' }}>
            © {new Date().getFullYear()} ARGOS Quant System. All rights reserved.
          </div>
        </div>
      </footer>

      <style jsx>{`
        .floating-formula {
          position: absolute;
          font-family: 'Courier New', monospace;
          font-size: 1.5rem;
          font-weight: 300;
          animation: float 20s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(10px) translateX(-10px);
          }
          75% {
            transform: translateY(-10px) translateX(5px);
          }
        }
      `}</style>
    </div>
  );
}
