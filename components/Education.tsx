import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpenCheck,
  BrainCircuit,
} from "lucide-react";

interface TimelineItem {
  type: "education" | "training" | "certificate";
  title: string;
  org: string;
  location?: string;
  period: string;
  detail?: string;
  icon: React.ReactNode;
}

const timeline: TimelineItem[] = [
  {
    type: "education",
    title: "B.Tech — Computer Science & Engineering",
    org: "Lovely Professional University",
    location: "India",
    period: "2023 – Present",
    detail: "CGPA: 6.20",
    icon: <GraduationCap size={20} />,
  },
  {
    type: "training",
    title: "Data Structures & Algorithms Training",
    org: "Skill Development Program",
    period: "Jun 2024 – Jul 2024",
    detail:
      "Improved coding optimization and structured problem-solving skills focusing on arrays, strings, recursion, linked lists, stacks, queues, trees, and graphs.",
    icon: <BrainCircuit size={20} />,
  },
  {
    type: "education",
    title: "Intermediate (12th)",
    org: "New Yashoda Public School",
    location: "Hisar, Haryana",
    period: "2022 – 2023",
    detail: "Percentage: 75%",
    icon: <GraduationCap size={20} />,
  },
  {
    type: "education",
    title: "Matriculation (10th)",
    org: "K.L. Arya D.A.V Public School",
    location: "Hisar, Haryana",
    period: "2020 – 2021",
    detail: "Percentage: 66%",
    icon: <GraduationCap size={20} />,
  },
  {
    type: "certificate",
    title: "Cloud Computing",
    org: "IIT Kharagpur · NPTEL",
    period: "2024",
    icon: <Award size={20} />,
  },
  {
    type: "certificate",
    title: "TCP/IP and Advanced Topics",
    org: "Coursera",
    period: "2024",
    icon: <BookOpenCheck size={20} />,
  },
];

const typeColors: Record<string, string> = {
  education: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
  training: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  certificate: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
};

const typeLabels: Record<string, string> = {
  education: "Education",
  training: "Training",
  certificate: "Certification",
};

export default function Education() {
  return (
    <SectionWrapper id="education" className="bg-slate-50 dark:bg-transparent">
      <SectionTitle
        title="Education & Training"
        subtitle="My academic journey and specialized learning"
      />

      <div className="relative">
        <div className="absolute left-[23px] top-0 bottom-0 w-px bg-slate-200 dark:bg-white/[0.06] hidden md:block" />

        <div className="space-y-8">
          {timeline.map((item, i) => (
            <motion.div
              key={`${item.title}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex gap-6 group"
            >
              {/* Icon dot */}
              <div className="flex-shrink-0 relative z-10 hidden md:flex">
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${typeColors[item.type]} group-hover:scale-110 transition-transform shadow-sm`}
                >
                  {item.icon}
                </div>
              </div>

              {/* Card */}
              <div className="flex-1 p-6 rounded-3xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] hover:border-teal-500/20 transition-all shadow-sm dark:shadow-none">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                  <span
                    className={`inline-flex px-3 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest border w-fit ${typeColors[item.type]}`}
                  >
                    {typeLabels[item.type]}
                  </span>
                  <span className="text-slate-400 dark:text-navy-400 text-xs font-bold tracking-tight">{item.period}</span>
                </div>

                <h3 className="text-slate-900 dark:text-white font-black text-lg md:text-xl mb-1">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-navy-300 text-base font-bold">
                  {item.org}
                  {item.location && (
                    <span className="text-slate-400 dark:text-navy-400 font-medium"> · {item.location}</span>
                  )}
                </p>
                {item.detail && (
                  <p className="mt-3 text-slate-500 dark:text-navy-200 text-sm leading-relaxed font-medium">{item.detail}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

