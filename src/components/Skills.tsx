import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";

interface SkillGroup {
  category: string;
  items: { name: string; level: number }[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    category: "Database & Querying",
    items: [
      { name: "SQL (Joins, Subqueries)", level: 85 },
      { name: "Aggregations & Group By", level: 80 },
      { name: "Constraints", level: 85 },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "Git / GitHub", level: 90 },
      { name: "Docker (Basics)", level: 65 },
    ],
  },
  {
    category: "Soft Skills",
    items: [
      { name: "Problem Solving", level: 95 },
      { name: "Analytical Thinking", level: 90 },
      { name: "Fast Learner", level: 95 },
      { name: "Team Collaboration", level: 90 },
    ],
  },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-white dark:bg-navy-900/40 transition-colors duration-300">
      <SectionTitle
        title="My Skills"
        subtitle="Technologies and competencies I've mastered"
      />

      <div className="grid md:grid-cols-2 gap-8">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.1, duration: 0.5 }}
            className="p-8 rounded-3xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] hover:border-teal-500/20 transition-all shadow-sm dark:shadow-none"
          >
            <h3 className="text-teal-600 dark:text-teal-400 text-sm font-bold uppercase tracking-widest mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-teal-500/30" />
              {group.category}
            </h3>

            <div className="space-y-6">
              {group.items.map((skill, si) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-900 dark:text-white text-sm font-bold">
                      {skill.name}
                    </span>
                    <span className="text-slate-500 dark:text-navy-400 text-xs font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        delay: gi * 0.1 + si * 0.05,
                        duration: 1,
                        ease: "circOut",
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

