import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  BookOpen,
  Zap,
  MessageSquare,
  ChevronRight,
  GraduationCap,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Tutoring",
    desc: "Get personalized explanations tailored to your learning style and pace.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: BookOpen,
    title: "Any Subject, Any Level",
    desc: "From high school math to university-level research — we cover it all.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: Zap,
    title: "Instant Answers",
    desc: "Get real-time streaming responses powered by Google Gemini 2.0.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: MessageSquare,
    title: "Contextual Conversations",
    desc: "Multi-turn conversations that remember your learning journey.",
    color: "from-emerald-500 to-teal-600",
  },
];

const stats = [
  { value: "50+", label: "Subjects Covered" },
  { value: "∞", label: "Questions Answered" },
  { value: "24/7", label: "Always Available" },
  { value: "Free", label: "With Your API Key" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0f0f13]/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-7 h-7 text-violet-400" />
          <span className="text-lg font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            EduMind AI
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/learn")}
            className="px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Learn
          </button>
          <button
            onClick={() => navigate("/chat")}
            className="px-4 py-2 text-sm bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors font-medium"
          >
            Start Learning
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 text-center">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-40 left-1/4 w-[300px] h-[300px] bg-cyan-600/8 rounded-full blur-[80px]" />
          <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-purple-600/8 rounded-full blur-[80px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Powered by Google Gemini 2.0
          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight mb-6">
            Learn Anything with
            <span className="block bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AI Intelligence
            </span>
          </h1>

          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Your personal AI tutor that explains concepts step-by-step, answers
            your questions instantly, and adapts to your unique learning style.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/chat")}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-violet-600/25"
            >
              Start Learning Free
              <ChevronRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/learn")}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-lg transition-all"
            >
              <BookOpen className="w-5 h-5" />
              Explore Topics
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/3 border border-white/5"
            >
              <div className="text-3xl font-extrabold text-violet-400 mb-1">{s.value}</div>
              <div className="text-sm text-zinc-500">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="text-violet-400">Excel</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              A complete AI learning platform built for students at every level.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="p-6 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all group"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-3xl mx-auto text-center p-12 rounded-3xl bg-gradient-to-br from-violet-600/20 to-purple-600/10 border border-violet-500/20"
        >
          <Star className="w-12 h-12 text-violet-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4">Ready to Learn Smarter?</h2>
          <p className="text-zinc-400 text-lg mb-8">
            Add your Google Gemini API key and start your AI-powered learning
            journey today — completely free.
          </p>
          <button
            onClick={() => navigate("/chat")}
            className="px-10 py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-violet-600/25"
          >
            Get Started Now →
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center border-t border-white/5 text-zinc-600 text-sm">
        © 2025 EduMind AI — Built with React, Vite, Tailwind CSS & Google Gemini
      </footer>
    </div>
  );
}
