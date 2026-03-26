import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import { Trophy, Code2, Cloud, Globe } from "lucide-react";

const achievements = [
  {
    icon: <Code2 size={28} />,
    stat: "100+",
    label: "LeetCode Problems Solved",
    description:
      "Solved 100+ coding problems covering arrays, recursion, linked lists, stacks, queues, trees, graphs, and dynamic programming.",
    color: "teal",
  },
  {
    icon: <Cloud size={28} />,
    stat: "IIT-KGP",
    label: "Cloud Computing — NPTEL",
    description:
      "Certified in Cloud Computing fundamentals from IIT Kharagpur, improving knowledge of distributed systems.",
    color: "violet",
  },
  {
    icon: <Globe size={28} />,
    stat: "Coursera",
    label: "TCP/IP & Advanced Topics",
    description:
      "Completed advanced networking certification covering core internet protocols and network architecture.",
    color: "amber",
  },
  {
    icon: <Trophy size={28} />,
    stat: "DSA",
    label: "Advanced Training",
    description:
      "Completed intensive DSA training focusing on coding optimization and structured problem-solving skills.",
    color: "emerald",
  },
];

const colorMap: Record<string, string> = {
  teal: "bg-teal-500/10 border-teal-500/20 text-teal-600 dark:text-teal-400",
  violet: "bg-violet-500/10 border-violet-500/20 text-violet-600 dark:text-violet-400",
  amber: "bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400",
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" className="bg-white dark:bg-navy-900/40 transition-colors duration-300">
      <SectionTitle
        title="Key Achievements"
        subtitle="Recognitions and milestones in my coding journey"
      />

      <div className="grid sm:grid-cols-2 gap-6">
        {achievements.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="group p-8 rounded-3xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] hover:border-teal-500/30 dark:hover:border-teal-500/20 transition-all duration-300 shadow-sm dark:shadow-none"
          >
            <div className="flex items-start gap-6">
              <div
                className={`w-16 h-16 rounded-2xl border flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${colorMap[a.color]}`}
              >
                {a.icon}
              </div>

              <div className="min-w-0 pt-1">
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">
                  {a.stat}
                </div>
                <div className="text-teal-600 dark:text-teal-400 text-sm font-bold uppercase tracking-wider mb-3">
                  {a.label}
                </div>
                <p className="text-slate-600 dark:text-navy-300 text-sm leading-relaxed font-medium">
                  {a.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

