import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { Code2, GraduationCap, Lightbulb, Rocket, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: <Code2 size={22} />,
    title: "Clean Code",
    desc: "Writing efficient, maintainable solutions",
  },
  {
    icon: <Lightbulb size={22} />,
    title: "Problem Solver",
    desc: "100+ LeetCode problems solved",
  },
  {
    icon: <GraduationCap size={22} />,
    title: "CS Student",
    desc: "B.Tech CSE at Lovely Professional University",
  },
  {
    icon: <Rocket size={22} />,
    title: "Fast Learner",
    desc: "Constantly exploring new technologies",
  },
];

export default function About() {
  return (
    <SectionWrapper id="about" className="bg-slate-50 dark:bg-transparent">
      <SectionTitle
        title="About Me"
        subtitle="A snapshot of who I am and what drives me"
      />

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Text content */}
        <div className="space-y-6">
          <p className="text-slate-700 dark:text-navy-100 text-lg md:text-xl leading-relaxed font-medium">
            I am a passionate <span className="text-teal-600 dark:text-teal-400 font-bold">Computer Science student</span> with a strong interest in <span className="text-slate-900 dark:text-white font-bold">Data Structures and Algorithms (DSA)</span>, problem-solving, and software development.
          </p>
          <p className="text-slate-600 dark:text-navy-200 text-base md:text-lg leading-relaxed">
            I enjoy building practical projects and continuously improving my coding skills. 
            I have solved <span className="text-slate-900 dark:text-white font-semibold">100+ problems on LeetCode</span> and like working with data, backend logic, and optimization techniques.
          </p>
          
          <div className="flex flex-wrap gap-6 pt-4">
            <div className="flex items-center gap-2 text-slate-600 dark:text-navy-300">
              <MapPin size={20} className="text-teal-500" />
              <span className="font-semibold text-sm">India</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-navy-300">
              <GraduationCap size={20} className="text-teal-500" />
              <span className="font-semibold text-sm">CGPA: 6.20</span>
            </div>
          </div>
        </div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="p-6 rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] hover:border-teal-500/30 dark:hover:border-teal-500/20 hover:bg-teal-50 dark:hover:bg-teal-500/[0.03] transition-all group shadow-sm shadow-slate-200/50 dark:shadow-none"
            >
              <div className="text-teal-500 mb-4 group-hover:scale-110 transition-transform">
                {h.icon}
              </div>
              <h3 className="text-slate-900 dark:text-white font-bold text-base mb-1">
                {h.title}
              </h3>
              <p className="text-slate-500 dark:text-navy-300 text-sm leading-relaxed font-medium">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

