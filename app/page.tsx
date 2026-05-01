'use client'

import { useState, useEffect } from 'react'
import {
  Brain, ShoppingBag, TrendingUp, Shield, Zap,
  ChevronDown, Star, Check, ArrowRight, Sparkles, BarChart3,
  MapPin, Bell, CreditCard, Target, Users, Award, Lock,
  Menu, X, Wifi, Battery, Signal
} from 'lucide-react'

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/10' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-emerald-500 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">FinSight <span className="gradient-text">AI</span></span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#instore" className="hover:text-white transition-colors">In-Store Mode</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#waitlist" className="btn-primary px-5 py-2 rounded-full text-sm font-semibold text-white">
            Get Early Access
          </a>
        </div>

        {/* Mobile */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden glass border-t border-white/10 px-6 py-4 flex flex-col gap-4 text-sm text-slate-300">
          {['features','instore','how-it-works','pricing','faq'].map(id => (
            <a key={id} href={`#${id}`} className="hover:text-white transition-colors capitalize" onClick={() => setMenuOpen(false)}>
              {id.replace('-',' ')}
            </a>
          ))}
          <a href="#waitlist" className="btn-primary px-5 py-2 rounded-full text-sm font-semibold text-white text-center mt-2" onClick={() => setMenuOpen(false)}>
            Get Early Access
          </a>
        </div>
      )}
    </nav>
  )
}

// ─── Phone Mock: AI Chat ──────────────────────────────────────────────────────
function AIChatPhone() {
  const [msgs, setMsgs] = useState([
    { role: 'ai', text: "Hey! I noticed you spent $340 on dining this month — 42% over your budget. Want me to suggest adjustments?" },
    { role: 'user', text: "Yes! Can you help me save more?" },
  ])
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setTyping(true)
      const t2 = setTimeout(() => {
        setTyping(false)
        setMsgs(prev => [...prev, {
          role: 'ai',
          text: "Based on your patterns, cutting 3 weekly coffee runs saves ~$52/mo. I can set a smart alert for you. 💡"
        }])
      }, 2200)
      return () => clearTimeout(t2)
    }, 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative w-[280px] mx-auto float-anim" style={{animationDelay: '0s'}}>
      <div className="relative rounded-[2.5rem] border-2 border-slate-700 bg-[#0A0A14] shadow-2xl overflow-hidden" style={{boxShadow:'0 0 60px rgba(124,58,237,0.3)'}}>
        <div className="flex items-center justify-between px-6 pt-4 pb-2 text-xs text-slate-400">
          <span className="font-medium">9:41</span>
          <div className="w-24 h-5 rounded-full bg-black absolute top-3 left-1/2 -translate-x-1/2" />
          <div className="flex items-center gap-1">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3 h-3" />
          </div>
        </div>
        <div className="px-4 pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-emerald-500 flex items-center justify-center">
              <Brain className="w-3 h-3 text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">FinSight AI</p>
              <p className="text-[10px] text-emerald-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />Active</p>
            </div>
          </div>
        </div>
        <div className="px-3 py-3 space-y-2.5 min-h-[220px]">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-[11px] leading-relaxed ${
                m.role === 'ai'
                  ? 'bg-violet-900/40 border border-violet-700/30 text-slate-200 rounded-tl-sm'
                  : 'bg-violet-600 text-white rounded-tr-sm'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-violet-900/40 border border-violet-700/30 rounded-2xl rounded-tl-sm px-3 py-2.5 flex gap-1">
                {[0,1,2].map(i => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-violet-400" style={{animation:`typing-dot 1.2s ease-in-out ${i*0.2}s infinite`}} />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="px-3 pb-6 pt-2 border-t border-white/5">
          <div className="glass rounded-full px-3 py-2 flex items-center gap-2">
            <span className="text-[11px] text-slate-500 flex-1">Ask FinSight AI anything…</span>
            <div className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center">
              <ArrowRight className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Phone Mock: In-Store Mode ────────────────────────────────────────────────
function InStorePhone() {
  const [scanning, setScanning] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setScanning(false), 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative w-[260px] mx-auto float-anim" style={{animationDelay:'0.8s'}}>
      <div className="relative rounded-[2.5rem] border-2 border-slate-700 bg-[#0A0A14] shadow-2xl overflow-hidden" style={{boxShadow:'0 0 60px rgba(16,185,129,0.3)'}}>
        <div className="flex items-center justify-between px-6 pt-4 pb-2 text-xs text-slate-400">
          <span className="font-medium">9:41</span>
          <div className="w-20 h-5 rounded-full bg-black absolute top-3 left-1/2 -translate-x-1/2" />
          <div className="flex items-center gap-1">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3 h-3" />
          </div>
        </div>
        <div className="px-4 pb-2 border-b border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <ShoppingBag className="w-3 h-3 text-emerald-400" />
              </div>
              <span className="text-xs font-semibold text-white">In-Store Mode</span>
            </div>
            <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full border border-emerald-400/20">LIVE</span>
          </div>
        </div>
        <div className="relative mx-3 my-3 rounded-xl bg-black/40 border border-white/8 overflow-hidden h-36 flex items-center justify-center">
          {scanning ? (
            <>
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-emerald-400 rounded-tl" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-emerald-400 rounded-tr" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-emerald-400 rounded-bl" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-emerald-400 rounded-br" />
              <div className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent scan-line opacity-80" />
              <p className="text-[11px] text-slate-400">Scanning item…</p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 px-4 text-center fade-in-up">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
                <Check className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-sm font-bold text-white">Go for it! ✓</p>
              <p className="text-[10px] text-slate-400 leading-relaxed">You have $127 left in your shopping budget this week. This item fits comfortably.</p>
            </div>
          )}
        </div>
        <div className="px-3 pb-2 space-y-1.5">
          <div className="flex justify-between text-[10px]">
            <span className="text-slate-400">Weekly Shopping Budget</span>
            <span className="text-emerald-400 font-semibold">$127 left</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full" style={{width:'42%'}} />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>$73 used</span>
            <span>$200 total</span>
          </div>
        </div>
        <div className="px-3 pb-5 pt-1">
          <div className="w-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold py-2 rounded-xl text-center flex items-center justify-center gap-1.5">
            <MapPin className="w-3 h-3" />
            Whole Foods Market — 0.2 mi
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Stats ───────────────────────────────────────────────────────────────────
const stats = [
  { value: '73%', label: 'of people overspend without realizing it' },
  { value: '#1', label: 'digital innovation consumers want in-store' },
  { value: '4.2×', label: 'faster savings vs. traditional budgeting' },
  { value: '$6,400', label: 'avg. annual savings for active users' },
]

// ─── Features ────────────────────────────────────────────────────────────────
const features = [
  {
    icon: Brain,
    color: 'violet',
    title: 'Generative AI Spending Analyst',
    desc: 'Ask anything about your finances in plain English. FinSight AI interprets your spending, identifies patterns, and delivers personalized advice — like having a CFO in your pocket.',
    tags: ['GPT-powered', 'Natural language', 'Personalized']
  },
  {
    icon: ShoppingBag,
    color: 'emerald',
    title: 'In-Store Mode™',
    desc: 'Open the app at checkout and instantly know if a purchase fits your budget. Scan a barcode, get a real-time affordability verdict, and never have buyer\'s remorse again.',
    tags: ['Barcode scan', 'Real-time', 'Budget-aware']
  },
  {
    icon: BarChart3,
    color: 'violet',
    title: 'Smart Spending Insights',
    desc: 'Visual breakdowns of where your money actually goes — with AI commentary that explains what it means and what to do about it. Not just data. Context.',
    tags: ['Visual analytics', 'AI commentary', 'Auto-categorized']
  },
  {
    icon: Bell,
    color: 'emerald',
    title: 'Proactive Budget Alerts',
    desc: 'Get nudges before you overspend, not after. FinSight learns your habits and warns you at the right moment — while you\'re still deciding, not when the bill arrives.',
    tags: ['Predictive alerts', 'Custom triggers', 'Habit learning']
  },
  {
    icon: Target,
    color: 'pink',
    title: 'Goal Autopilot',
    desc: 'Set a savings goal — vacation, emergency fund, new laptop. FinSight automatically identifies micro-savings opportunities in your daily spending to get you there faster.',
    tags: ['Smart goals', 'Micro-savings', 'Progress tracking']
  },
  {
    icon: Shield,
    color: 'violet',
    title: 'Bank-Grade Security',
    desc: 'End-to-end encryption, read-only bank connections, and zero data selling. Your financial data never trains AI models without your explicit consent.',
    tags: ['256-bit encryption', 'Read-only access', 'No data selling']
  },
]

// ─── How It Works ─────────────────────────────────────────────────────────────
const steps = [
  { num: '01', icon: CreditCard, title: 'Connect Your Accounts', desc: 'Securely link your bank accounts, credit cards, and wallets in under 60 seconds. Read-only access — we can never move your money.' },
  { num: '02', icon: Brain, title: 'AI Learns Your Patterns', desc: 'FinSight AI analyzes 90 days of history to understand your spending habits, recurring charges, and budget leaks. No manual categorization needed.' },
  { num: '03', icon: ShoppingBag, title: 'Shop Smarter In-Store', desc: 'Enable In-Store Mode™ before you shop. Scan items, ask the AI questions, and know instantly if each purchase aligns with your goals.' },
  { num: '04', icon: TrendingUp, title: 'Watch Your Wealth Grow', desc: 'Weekly AI summaries, goal progress updates, and actionable insights delivered automatically. Most users see measurable improvement in 30 days.' },
]

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  { quote: "I used to overspend every month without knowing where it went. FinSight's AI pinpointed exactly where — and I've saved $680 in just two months.", name: 'Maya R.', role: 'Graphic Designer', avatar: 'MR', stars: 5, savings: '+$680 saved' },
  { quote: "The In-Store Mode is genuinely brilliant. I opened it at Target, scanned a jacket, and the AI talked me through whether it was a good call. I said no — and don't regret it.", name: 'Jordan K.', role: 'Marketing Manager', avatar: 'JK', stars: 5, savings: '+$1,240 saved' },
  { quote: "Finally — a finance app that speaks human. I asked 'can I afford a trip to Mexico next month?' and it gave me a real answer with a plan. This is what banking apps should be.", name: 'Priya S.', role: 'Nurse Practitioner', avatar: 'PS', stars: 5, savings: '+$940 saved' },
]

// ─── Pricing ──────────────────────────────────────────────────────────────────
const plans = [
  {
    name: 'Starter', price: 'Free', period: 'forever',
    desc: 'For people just getting started with smarter spending.',
    features: ['AI spending summaries (weekly)', 'Up to 2 accounts connected', 'Basic budget categories', 'Mobile app access', '30-day transaction history'],
    cta: 'Start Free', highlight: false,
  },
  {
    name: 'Pro', price: '$9', period: '/month',
    desc: 'For people serious about financial growth.',
    features: ['Unlimited AI chat (GPT-4 powered)', 'In-Store Mode™ with barcode scanning', 'Unlimited accounts connected', 'Proactive budget alerts', 'Goal Autopilot', 'Full transaction history', 'Weekly AI coaching reports', 'Priority support'],
    cta: 'Start 14-Day Free Trial', highlight: true, badge: 'Most Popular'
  },
  {
    name: 'Family', price: '$19', period: '/month',
    desc: 'Everything in Pro, for up to 5 family members.',
    features: ['All Pro features for 5 members', 'Shared family budget dashboard', 'Per-member spending controls', 'Family savings goals', 'Spend pattern comparison', 'Dedicated account manager'],
    cta: 'Start Family Trial', highlight: false,
  },
]

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'Is my financial data safe?', a: 'Absolutely. We use 256-bit AES encryption, bank-level security protocols, and read-only API connections through Plaid — the same technology trusted by major US banks. We never sell your data and your information never trains AI models without explicit consent.' },
  { q: 'How does In-Store Mode actually work?', a: 'Open the app before or during shopping. FinSight uses your live budget data, location (optional), and our AI to give you a real-time affordability verdict. Scan a barcode for instant item-specific analysis, or ask the AI in natural language.' },
  { q: 'Which banks and cards does FinSight support?', a: 'FinSight connects to over 12,000 US financial institutions including Chase, Bank of America, Wells Fargo, Citi, Amex, and all major credit unions via Plaid. International bank support is on our roadmap.' },
  { q: 'How is FinSight different from Mint or YNAB?', a: 'Legacy budgeting apps show you what happened — FinSight tells you what to do about it, in real time, before you spend. The AI chat is like having a financial advisor on call, and In-Store Mode is a capability no other finance app offers.' },
  { q: 'What AI model powers FinSight?', a: 'FinSight uses GPT-4 Turbo for conversation and analysis, combined with our proprietary spending-pattern models fine-tuned on financial data. This combination gives you advice that is both conversationally natural and financially precise.' },
  { q: 'When will the app launch?', a: 'We are currently in private beta. Early access members get in first, locked-in Pro pricing for life, and direct input into which features ship next. Join the waitlist to secure your spot.' },
]

// ─── Email Capture ────────────────────────────────────────────────────────────
function EmailCapture({ variant = 'default' }: { variant?: 'default' | 'hero' }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setLoading(true)
    if (typeof window !== 'undefined' && (window as any).posthog) {
      (window as any).posthog.capture('waitlist_signup', { variant })
    }
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
          <Check className="w-6 h-6 text-emerald-400" />
        </div>
        <p className="text-emerald-300 font-semibold text-lg">You are on the list! 🎉</p>
        <p className="text-slate-400 text-sm text-center max-w-xs">We will reach out with early access details. Expect something special in your inbox soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-3 w-full ${variant === 'hero' ? 'max-w-lg' : 'max-w-md'}`}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Enter your email address"
        required
        className="flex-1 glass rounded-full px-5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all"
      />
      <button
        type="submit"
        disabled={loading}
        className="btn-primary px-6 py-3 rounded-full text-sm font-semibold text-white whitespace-nowrap disabled:opacity-70 flex items-center gap-2 justify-center"
        id="waitlist-cta"
        onClick={() => {
          if (typeof window !== 'undefined' && (window as any).posthog) {
            (window as any).posthog.capture('cta_click', { variant, section: 'email_capture' })
          }
        }}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>Get Early Access <ArrowRight className="w-4 h-4" /></>
        )}
      </button>
    </form>
  )
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`glass card-hover rounded-2xl overflow-hidden transition-all duration-300 ${open ? 'animated-border' : ''}`}>
      <button
        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-white text-sm sm:text-base">{q}</span>
        <ChevronDown className={`w-5 h-5 text-violet-400 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="text-slate-400 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Page() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).posthog) {
      (window as any).posthog.capture('$pageview')
    }
  }, [])

  return (
    <main className="min-h-screen bg-[#080C18] text-white overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
        <div className="orb w-[600px] h-[600px] bg-violet-700/20 -top-48 -left-48" />
        <div className="orb w-[500px] h-[500px] bg-emerald-700/15 -bottom-32 -right-32" />
        <div className="orb w-[300px] h-[300px] bg-violet-900/30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="relative z-10 max-w-7xl w-full mx-auto">
          <div className="flex justify-center mb-6">
            <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4 text-violet-400" />
              <span className="text-slate-300">The #1 digital finance innovation consumers want</span>
              <span className="text-violet-400">→</span>
            </div>
          </div>
          <div className="text-center mb-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6">
              Your Money,<br/>
              <span className="gradient-text">Finally Intelligent</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              FinSight AI combines <strong className="text-white">generative AI spending insights</strong> with an industry-first{' '}
              <strong className="text-emerald-400">In-Store Mode™</strong> — so you always know exactly where your money goes and whether you can afford what is in your cart.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 mb-16" id="waitlist">
            <EmailCapture variant="hero" />
            <p className="text-sm text-slate-500">Free to start · No credit card · Join 12,400+ on the waitlist</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            <AIChatPhone />
            <div className="hidden sm:block w-px h-64 bg-gradient-to-b from-transparent via-slate-700 to-transparent" />
            <InStorePhone />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-12 border-y border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/10 via-transparent to-emerald-900/10" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-black gradient-text mb-1">{s.value}</p>
                <p className="text-sm text-slate-400 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="orb w-[400px] h-[400px] bg-pink-900/15 top-0 right-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="glass-violet rounded-full px-4 py-1.5 inline-flex items-center gap-2 mb-6 text-sm text-violet-300">
            <Zap className="w-4 h-4" /> The Real Problem with Personal Finance
          </div>
          <h2 className="text-4xl sm:text-5xl font-black mb-8 leading-tight">
            You are not bad with money.<br/>
            <span className="gradient-text-pink">Your tools are just terrible.</span>
          </h2>
          <p className="text-lg text-slate-400 mb-12 leading-relaxed">
            Traditional budgeting apps show you a chart. You feel bad for 10 seconds, then forget about it. There is no real-time guidance, no AI that understands your life, and absolutely no help when you are standing in a store deciding whether to swipe your card.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              { emoji: '😰', title: 'End-of-Month Shock', desc: 'You check your balance and have no idea where $800 went this month.' },
              { emoji: '🤷', title: 'No In-Moment Guidance', desc: 'When you are at checkout, there is zero intelligence telling you if this is a smart buy.' },
              { emoji: '📊', title: 'Charts Do Not Change Behavior', desc: 'Seeing a pie chart of your spending does not stop you from doing it again next month.' },
            ].map((p, i) => (
              <div key={i} className="glass card-hover rounded-2xl p-6">
                <div className="text-3xl mb-3">{p.emoji}</div>
                <h3 className="font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6 relative">
        <div className="orb w-[500px] h-[500px] bg-violet-900/20 -left-48 top-0" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="glass-emerald rounded-full px-4 py-1.5 inline-flex items-center gap-2 mb-6 text-sm text-emerald-300">
              <Sparkles className="w-4 h-4" /> Everything you need. Nothing you do not.
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Built for how you actually <span className="gradient-text">spend money</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Not how you wish you did. FinSight meets you where you are — in real life, in real stores, in real time.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon
              const isViolet = f.color === 'violet'
              const isEmerald = f.color === 'emerald'
              return (
                <div key={i} className={`glass card-hover rounded-2xl p-7 ${i === 1 ? 'glass-emerald' : ''}`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                    isViolet ? 'bg-violet-900/50 border border-violet-700/30' :
                    isEmerald ? 'bg-emerald-900/50 border border-emerald-700/30' :
                    'bg-pink-900/50 border border-pink-700/30'
                  }`}>
                    <Icon className={`w-6 h-6 ${isViolet ? 'text-violet-400' : isEmerald ? 'text-emerald-400' : 'text-pink-400'}`} />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-3">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{f.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {f.tags.map((t, ti) => (
                      <span key={ti} className={`text-xs px-2.5 py-1 rounded-full border ${
                        isViolet ? 'text-violet-300 border-violet-700/40 bg-violet-900/30' :
                        isEmerald ? 'text-emerald-300 border-emerald-700/40 bg-emerald-900/30' :
                        'text-pink-300 border-pink-700/40 bg-pink-900/30'
                      }`}>{t}</span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* IN-STORE SPOTLIGHT */}
      <section id="instore" className="py-24 px-6 relative overflow-hidden">
        <div className="orb w-[600px] h-[600px] bg-emerald-900/20 right-0 top-1/2 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="glass-emerald rounded-3xl p-8 sm:p-12 lg:p-16 border border-emerald-500/20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative z-10">
                <div className="glass rounded-full px-4 py-1.5 inline-flex items-center gap-2 mb-6 text-sm text-emerald-300 border-emerald-500/30">
                  <ShoppingBag className="w-4 h-4" /> Industry-First Feature
                </div>
                <h2 className="text-4xl sm:text-5xl font-black mb-6 leading-tight">
                  In-Store Mode™<br/>
                  <span className="text-emerald-400">The finance feature<br/>consumers ranked #1</span>
                </h2>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  The moment you walk into a store, FinSight switches into In-Store Mode — giving you real-time budget awareness, barcode scanning, and AI guidance right at the point of decision.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    { icon: MapPin, text: 'Auto-activates when you enter a store (location optional)' },
                    { icon: Zap, text: 'Scan any barcode for instant affordability analysis' },
                    { icon: Bell, text: 'Real-time budget remaining updates as you shop' },
                    { icon: Check, text: 'Ask the AI: can I afford this? in plain English' },
                  ].map((item, i) => {
                    const Icon = item.icon
                    return (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-emerald-400" />
                        </div>
                        <span className="text-slate-300 text-sm leading-relaxed">{item.text}</span>
                      </li>
                    )
                  })}
                </ul>
                <a href="#waitlist" className="btn-emerald px-7 py-3.5 rounded-full font-semibold text-white inline-flex items-center gap-2">
                  Try In-Store Mode Free <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="flex flex-col items-center gap-8">
                <InStorePhone />
                <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                  {[
                    { val: '2.1s', label: 'Avg. scan-to-verdict time' },
                    { val: '94%', label: 'Users report less impulse buying' },
                    { val: '$156', label: 'Avg. monthly savings in-store' },
                    { val: '4.9★', label: 'In-Store Mode rating' },
                  ].map((s, i) => (
                    <div key={i} className="glass rounded-xl p-4 text-center">
                      <p className="text-2xl font-black text-emerald-400 mb-1">{s.val}</p>
                      <p className="text-xs text-slate-400 leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Up and running in <span className="gradient-text">4 simple steps</span>
            </h2>
            <p className="text-lg text-slate-400">No spreadsheets. No manual entry. No finance degree required.</p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-16 left-16 right-16 h-px bg-gradient-to-r from-violet-500/20 via-emerald-500/20 to-violet-500/20" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, i) => {
                const Icon = step.icon
                return (
                  <div key={i} className="relative glass card-hover rounded-2xl p-7 text-center">
                    <div className="relative inline-flex items-center justify-center mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-900/80 to-violet-800/40 border border-violet-700/40 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-violet-400" />
                      </div>
                      <span className="absolute -top-2 -right-2 text-[10px] font-black text-slate-500 bg-[#080C18] px-1.5 py-0.5 rounded-full border border-slate-800">{step.num}</span>
                    </div>
                    <h3 className="font-bold text-white mb-3 text-base">{step.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="text-center mt-12">
            <a href="#waitlist" className="btn-primary px-8 py-4 rounded-full font-semibold text-white inline-flex items-center gap-2 text-lg">
              Start My Free Account <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="orb w-[400px] h-[400px] bg-violet-900/20 left-0 top-0" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="glass-violet rounded-full px-4 py-1.5 inline-flex items-center gap-2 mb-6 text-sm text-violet-300">
              <Users className="w-4 h-4" /> Real People, Real Results
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              People are already <span className="gradient-text">saving more</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass card-hover rounded-2xl p-8 flex flex-col">
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({length: t.stars}).map((_, si) => (
                    <Star key={si} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">"{t.quote}"</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">{t.savings}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <p className="text-sm text-slate-500 mb-8">Featured in and trusted by</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
              {['TechCrunch', 'Forbes', 'Product Hunt', 'Fast Company', 'Wired'].map(brand => (
                <span key={brand} className="text-lg font-black text-slate-300 tracking-tight">{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6 relative">
        <div className="orb w-[400px] h-[400px] bg-emerald-900/15 right-0 bottom-0" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Simple, honest <span className="gradient-text">pricing</span>
            </h2>
            <p className="text-lg text-slate-400">Start free. Upgrade when you are ready. Cancel anytime.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan, i) => (
              <div key={i} className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlight ? 'glass-violet border-2 border-violet-500/40' : 'glass border border-white/8'
              }`}>
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-violet-600 to-violet-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">{plan.badge}</span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-bold text-lg text-white mb-1">{plan.name}</h3>
                  <p className="text-sm text-slate-400 mb-4">{plan.desc}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-black text-white">{plan.price}</span>
                    {plan.period !== 'forever' && <span className="text-slate-400 mb-2">{plan.period}</span>}
                    {plan.period === 'forever' && <span className="text-slate-500 mb-2 text-sm">forever</span>}
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-3">
                      <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.highlight ? 'text-violet-400' : 'text-emerald-400'}`} />
                      <span className="text-sm text-slate-300">{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#waitlist"
                  className={`w-full py-3.5 rounded-full font-semibold text-sm text-center transition-all duration-300 ${
                    plan.highlight ? 'btn-primary text-white' : 'glass border border-white/15 text-white hover:border-violet-500/40 hover:text-violet-300'
                  }`}
                  onClick={() => {
                    if (typeof window !== 'undefined' && (window as any).posthog) {
                      (window as any).posthog.capture('cta_click', { section: 'pricing', plan: plan.name })
                    }
                  }}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-10 glass rounded-2xl p-6 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            {[
              { icon: Shield, text: '256-bit encryption' },
              { icon: Lock, text: 'Read-only bank access' },
              { icon: Award, text: '14-day money-back guarantee' },
              { icon: Users, text: 'Cancel anytime, no questions' },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-violet-400" />
                  <span>{item.text}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 relative">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Questions? <span className="gradient-text">We have answers.</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => <FAQItem key={i} {...f} />)}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="orb w-[600px] h-[600px] bg-violet-900/25 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-3xl mx-auto text-center relative z-10" id="waitlist-final">
          <div className="glass rounded-3xl p-10 sm:p-14 animated-border">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-emerald-500 flex items-center justify-center mx-auto mb-6">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4 leading-tight">
              Stop guessing.<br/>
              <span className="gradient-text">Start knowing.</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Join 12,400+ people already on the waitlist. Early access members get <strong className="text-white">locked-in Pro pricing for life</strong> and first access to In-Store Mode™.
            </p>
            <div className="flex justify-center mb-6">
              <EmailCapture variant="default" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" />Free to start</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" />No credit card needed</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" />Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-emerald-500 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg">FinSight <span className="gradient-text">AI</span></span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">AI-powered personal finance with In-Store Mode™. Know your finances before you buy.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'In-Store Mode', 'How It Works', 'Pricing', 'Security'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Data Security'] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-semibold text-white mb-4 text-sm">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-600">© 2025 FinSight AI, Inc. All rights reserved.</p>
            <div className="flex items-center gap-4 text-sm text-slate-600">
              <span>Made with ♥ for people who deserve better tools</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
