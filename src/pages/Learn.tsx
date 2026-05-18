import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calculator,
  Atom,
  Globe,
  Code2,
  BookOpen,
  Music,
  Palette,
  FlaskConical,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

const subjects = [
  {
    icon: Calculator,
    title: "Mathematics",
    desc: "Algebra, Calculus, Statistics, Geometry",
    color: "from-violet-500 to-purple-600",
    topics: ["Linear Algebra", "Calculus", "Probability", "Trigonometry"],
  },
  {
    icon: Atom,
    title: "Physics",
    desc: "Mechanics, Thermodynamics, Quantum Physics",
    color: "from-blue-500 to-cyan-600",
    topics: ["Newton's Laws", "Waves", "Electromagnetism", "Relativity"],
  },
  {
    icon: FlaskConical,
    title: "Chemistry",
    desc: "Organic, Inorganic, Physical Chemistry",
    color: "from-emerald-500 to-teal-600",
    topics: ["Periodic Table", "Chemical Bonds", "Reactions", "Thermochemistry"],
  },
  {
    icon: Globe,
    title: "History & Social",
    desc: "World History, Geography, Economics",
    color: "from-amber-500 to-orange-600",
    topics: ["Ancient Civilizations", "World Wars", "Economics", "Political Science"],
  },
  {
    icon: Code2,
    title: "Computer Science",
    desc: "Programming, Algorithms, Data Structures",
    color: "from-pink-500 to-rose-600",
    topics: ["Python", "Data Structures", "Algorithms", "Web Dev"],
  },
  {
    icon: BookOpen,
    title: "Literature & Language",
    desc: "Writing, Grammar, Literature Analysis",
    color: "from-indigo-500 to-violet-600",
    topics: ["Essay Writing", "Poetry", "Grammar", "Literary Analysis"],
  },
  {
    icon: Palette,
    title: "Arts & Design",
    desc: "Art History, Design Principles, Creativity",
    color: "from-fuchsia-500 to-pink-600",
    topics: ["Art History", "Color Theory", "Design Thinking", "Architecture"],
  },
  {
    icon: Music,
    title: "Music Theory",
    desc: "Notes, Scales, Harmony, Composition",
    color: "from-cyan-500 to-sky-600",
    topics: ["Music Notation", "Scales & Modes", "Harmony", "Composition"],
  },
];

export default function Learn() {
  const navigate = useNavigate();

  const startLearning = (topic: string) => {
    // Pre-populate a chat prompt
    sessionStorage.setItem("edumind-starter-prompt", `Teach me about "${topic}". Start with the basics and explain with examples.`);
    navigate("/chat");
  };

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center gap-4 px-6 py-4 bg-[#0f0f13]/80 backdrop-blur-xl border-b border-white/5">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <span className="text-white font-semibold">Explore Topics</span>
      </nav>

      <div className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-3">
              What do you want to <span className="text-violet-400">learn today?</span>
            </h1>
            <p className="text-zinc-400">
              Choose a subject and start an AI-powered learning session instantly.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {subjects.map((subject, i) => (
              <motion.div
                key={subject.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="group rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${subject.color}`} />
                <div className="p-5">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <subject.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-base mb-1">{subject.title}</h3>
                  <p className="text-xs text-zinc-500 mb-4">{subject.desc}</p>
                  <div className="space-y-1.5">
                    {subject.topics.map((topic) => (
                      <button
                        key={topic}
                        onClick={() => startLearning(topic)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/3 hover:bg-white/8 text-xs text-zinc-400 hover:text-white transition-all group/btn"
                      >
                        <span>{topic}</span>
                        <ChevronRight className="w-3 h-3 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => startLearning(subject.title)}
                    className={`w-full mt-4 py-2 rounded-lg bg-gradient-to-r ${subject.color} opacity-0 group-hover:opacity-100 transition-all text-white text-xs font-medium`}
                  >
                    Ask about {subject.title}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
