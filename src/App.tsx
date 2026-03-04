import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  CheckCircle,
  Zap,
  BrainCircuit,
  MessageSquare,
  BarChart2,
  Users,
  Clock,
  Star,
  PlayCircle,
  Mic,
} from "lucide-react"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">PrepAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
            <a href="#" className="text-white hover:text-violet-400 transition-colors">Sign in</a>
          </div>
          <Button className="bg-violet-600 hover:bg-violet-500 text-white text-sm px-4 py-2">
            Start free trial
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-24 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge className="bg-violet-900 text-violet-300 border-violet-700 mb-6 px-3 py-1 text-xs font-medium">
            Trusted by 12,000+ job seekers in 2026
          </Badge>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
            Ace every interview with{" "}
            <span className="text-violet-400">AI-powered</span> practice
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            PrepAI simulates real job interviews, gives instant feedback on your answers, and
            builds your confidence — so you walk in ready, not nervous.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 text-base font-semibold flex items-center gap-2">
              Practice your first interview
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-gray-800 px-8 py-3 text-base flex items-center gap-2"
            >
              <PlayCircle className="w-4 h-4" />
              Watch a demo
            </Button>
          </div>

          {/* Mock UI screenshot */}
          <div className="mt-16 max-w-3xl mx-auto rounded-2xl border border-gray-700 bg-gray-900 overflow-hidden shadow-2xl shadow-violet-950/40">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-gray-900">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="ml-4 flex-1 bg-gray-800 rounded-md h-5 text-xs text-gray-500 flex items-center px-3">
                app.prepai.io/session/live
              </div>
            </div>
            {/* Mock interview panel */}
            <div className="p-6 grid grid-cols-3 gap-4">
              {/* Question panel */}
              <div className="col-span-2 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center">
                    <BrainCircuit className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-300">AI Interviewer</span>
                  <Badge className="bg-green-900 text-green-400 border-green-700 text-xs ml-auto">Live</Badge>
                </div>
                <div className="bg-gray-800 rounded-xl p-4 text-sm text-gray-200 leading-relaxed">
                  Tell me about a time you had to lead a project under a tight deadline. How did
                  you prioritize tasks and keep the team aligned?
                </div>
                <div className="bg-violet-950/40 border border-violet-800/50 rounded-xl p-4 text-sm text-gray-300 leading-relaxed">
                  "In my last role at a startup, we had a two-week sprint to ship a new billing
                  module before a major client demo..."
                  <span className="inline-block w-2 h-4 bg-violet-400 ml-1 animate-pulse" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <Button className="bg-violet-600 hover:bg-violet-500 text-white text-xs px-4 py-2 flex items-center gap-2">
                    <Mic className="w-3 h-3" /> Speaking…
                  </Button>
                  <span className="text-xs text-gray-500">0:42 elapsed</span>
                </div>
              </div>
              {/* Feedback sidebar */}
              <div className="space-y-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Live feedback</p>
                {[
                  { label: "Clarity", score: 87, color: "bg-violet-500" },
                  { label: "STAR format", score: 72, color: "bg-blue-500" },
                  { label: "Confidence", score: 91, color: "bg-emerald-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>{item.label}</span>
                      <span>{item.score}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
                <div className="mt-4 bg-gray-800 rounded-lg p-3 text-xs text-gray-400 leading-relaxed">
                  💡 Use specific numbers to strengthen your impact statement.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to land the job</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              PrepAI combines adaptive AI questioning, real-time coaching, and deep analytics
              into one focused platform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <BrainCircuit className="w-6 h-6 text-violet-400" />,
                title: "Role-specific question banks",
                desc: "Thousands of curated questions for SWE, PM, design, finance, and more — tailored to your target company and level.",
              },
              {
                icon: <MessageSquare className="w-6 h-6 text-violet-400" />,
                title: "Real-time answer coaching",
                desc: "Get instant feedback on structure, clarity, and depth as you speak. Our AI suggests improvements on the fly.",
              },
              {
                icon: <BarChart2 className="w-6 h-6 text-violet-400" />,
                title: "Progress analytics",
                desc: "Track your performance over time, identify weak spots, and see exactly how much you've improved before your big day.",
              },
              {
                icon: <Mic className="w-6 h-6 text-violet-400" />,
                title: "Voice & text modes",
                desc: "Practice by speaking aloud for the most realistic experience, or type your answers when you need to prep quietly.",
              },
              {
                icon: <Clock className="w-6 h-6 text-violet-400" />,
                title: "Timed mock sessions",
                desc: "Simulate real interview pressure with configurable timers. Build the habit of thinking clearly under time constraints.",
              },
              {
                icon: <Users className="w-6 h-6 text-violet-400" />,
                title: "Peer mock sessions",
                desc: "Book live mock interviews with other PrepAI users or professional coaches. Get human-quality feedback at scale.",
              },
            ].map((f) => (
              <Card key={f.title} className="bg-gray-900 border-gray-800 hover:border-violet-700/60 transition-colors">
                <CardHeader className="pb-2 pt-6 px-6">
                  <div className="w-10 h-10 rounded-lg bg-violet-950 flex items-center justify-center mb-3">
                    {f.icon}
                  </div>
                  <h3 className="font-semibold text-white text-base">{f.title}</h3>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "I had three final-round interviews in a week. PrepAI helped me nail all of them. Got offers from two.",
                name: "Jamie L.",
                role: "Product Manager @ Stripe",
              },
              {
                quote: "The live feedback feature is game-changing. I didn't realize how often I said 'um' until PrepAI showed me.",
                name: "Marcus T.",
                role: "Software Engineer @ Figma",
              },
              {
                quote: "I was switching careers after 8 years. The role-specific banks for non-traditional backgrounds were exactly what I needed.",
                name: "Priya S.",
                role: "Data Scientist @ Anthropic",
              },
            ].map((t) => (
              <Card key={t.name} className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-violet-400 fill-violet-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">"{t.quote}"</p>
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-20 bg-gray-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, honest pricing</h2>
            <p className="text-gray-400 text-lg">Start free, upgrade when you need more practice.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tier: "Free",
                price: "$0",
                per: "forever",
                desc: "Get started with the basics.",
                features: [
                  "5 mock interviews/month",
                  "Text mode only",
                  "Basic feedback scores",
                  "Access to general question bank",
                ],
                cta: "Get started",
                highlight: false,
              },
              {
                tier: "Pro",
                price: "$19",
                per: "per month",
                desc: "For serious job seekers.",
                features: [
                  "Unlimited mock interviews",
                  "Voice + text modes",
                  "Real-time coaching & tips",
                  "Role & company-specific questions",
                  "Progress analytics dashboard",
                  "Export session transcripts",
                ],
                cta: "Start free trial",
                highlight: true,
              },
              {
                tier: "Teams",
                price: "$49",
                per: "per seat / month",
                desc: "For bootcamps & career coaches.",
                features: [
                  "Everything in Pro",
                  "Cohort management dashboard",
                  "Bulk seat assignment",
                  "Coach review & annotations",
                  "Custom question uploads",
                  "Priority support",
                ],
                cta: "Contact sales",
                highlight: false,
              },
            ].map((p) => (
              <Card
                key={p.tier}
                className={`relative border ${
                  p.highlight
                    ? "border-violet-600 bg-violet-950/30 shadow-lg shadow-violet-900/30"
                    : "border-gray-800 bg-gray-900"
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-violet-600 text-white border-0 text-xs px-3 py-1">Most popular</Badge>
                  </div>
                )}
                <CardHeader className="px-6 pt-8 pb-4">
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">{p.tier}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-white">{p.price}</span>
                    <span className="text-gray-500 text-sm mb-1">/{p.per}</span>
                  </div>
                  <p className="text-gray-400 text-sm mt-1">{p.desc}</p>
                </CardHeader>
                <CardContent className="px-6 pb-8">
                  <ul className="space-y-3 mb-8">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                        <CheckCircle className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      p.highlight
                        ? "bg-violet-600 hover:bg-violet-500 text-white"
                        : "border border-gray-700 bg-transparent hover:bg-gray-800 text-gray-300"
                    }`}
                  >
                    {p.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <Zap className="w-10 h-10 text-violet-400 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your next offer is one session away</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join 12,000+ candidates who used PrepAI to go from "nervous wreck" to "confident closer."
          </p>
          <Button className="bg-violet-600 hover:bg-violet-500 text-white px-10 py-3 text-base font-semibold flex items-center gap-2 mx-auto">
            Practice now — it's free
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm">PrepAI</span>
            <span className="text-gray-600 text-sm ml-2">— Land the job. Every time.</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
