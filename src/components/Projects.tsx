import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import { ExternalLink, Github, BarChart3, Database } from "lucide-react";

interface Project {
  title: string;
  period: string;
  description: string;
  details: string[];
  tech: string[];
  icon: React.ReactNode;
  github?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Crime Against Women Dashboard",
    period: "Nov 2024 – Dec 2024",
    description:
      "An interactive analytics dashboard built with Microsoft Power BI, visualizing over a decade of crime data across Indian states to uncover patterns and drive awareness.",
    details: [
      "Analyzed crime data spanning 2001–2014 across multiple categories including domestic violence, assault, and kidnapping",
      "Performed end-to-end data cleaning and transformation using Power Query Editor and DAX",
      "Visualized insights state-wise and year-wise for comparative analysis",
    ],
    tech: ["Power BI", "DAX", "Power Query", "Data Analytics"],
    icon: <BarChart3 size={24} />,
    github: "https://github.com/Aman9896",
    featured: true,
  },
  {
    title: "Phone Directory Application",
    period: "Jan 2024 – Mar 2024",
    description:
      "A high-performance phone directory application that leverages core data structures for efficient contact management.",
    details: [
      "Implemented using Arrays, Linked List, HashMap, and BST for optimized searching and storage",
      "Added features for insert, delete, update, and search contacts with optimized performance",
      "Focused on time and space complexity to ensure lightning-fast operations",
    ],
    tech: ["Java", "DSA", "HashMap", "BST"],
    icon: <Database size={24} />,
    github: "https://github.com/Aman9896",
    featured: true,
  },
];

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="bg-slate-50 dark:bg-transparent">
      <SectionTitle
        title="Featured Projects"
        subtitle="Some of my recent work in data and development"
      />

      <div className="grid gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="group relative p-8 md:p-10 rounded-3xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] hover:border-teal-500/30 dark:hover:border-teal-500/20 transition-all duration-300 shadow-xl shadow-slate-200/50 dark:shadow-none"
          >
            {/* Featured badge */}
            {project.featured && (
              <div className="absolute top-8 right-8 px-4 py-1 rounded-full bg-teal-500/10 border border-teal-500/20">
                <span className="text-teal-600 dark:text-teal-400 text-xs font-bold uppercase tracking-widest">
                  Featured Project
                </span>
              </div>
            )}

            <div className="flex flex-col lg:flex-row gap-10">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:rotate-6 transition-transform duration-500">
                  {project.icon}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-teal-500 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-slate-500 dark:text-navy-400 text-xs font-bold">
                    {project.period}
                  </span>
                </div>

                <p className="text-slate-600 dark:text-navy-200 text-base leading-relaxed mb-6 font-medium">
                  {project.description}
                </p>

                {/* Key points */}
                <ul className="grid sm:grid-cols-1 gap-3 mb-8">
                  {project.details.map((d, di) => (
                    <li
                      key={di}
                      className="flex items-start gap-3 text-slate-500 dark:text-navy-300 text-sm font-medium"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>

                {/* Tech stack & links */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-slate-100 dark:border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-4 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-navy-200 text-xs font-bold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-600 dark:text-navy-300 hover:text-teal-600 dark:hover:text-teal-400 text-sm font-bold transition-colors"
                      >
                        <Github size={18} />
                        Source
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-600 dark:text-navy-300 hover:text-teal-600 dark:hover:text-teal-400 text-sm font-bold transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

