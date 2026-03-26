import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socials = [
    { icon: <Mail size={18} />, href: "mailto:niranjaniaman923@gmail.com" },
    { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/aman-niranjani" },
    { icon: <Github size={18} />, href: "https://github.com/Aman9896" },
  ];

  return (
    <footer className="py-12 px-6 border-t border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-transparent transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <div className="space-y-2">
          <div className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
            Aman Niranjani<span className="text-teal-600 dark:text-teal-400">.</span>
          </div>
          <p className="text-slate-500 dark:text-navy-400 text-sm font-bold">
            &copy; {currentYear} · Crafted with passion and code
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex items-center gap-4">
            {socials.map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="w-10 h-10 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] flex items-center justify-center text-slate-600 dark:text-navy-400 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-500/30 transition-all shadow-sm dark:shadow-none"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-slate-400 dark:text-navy-400 hover:text-teal-600 dark:hover:text-teal-400 text-xs font-black uppercase tracking-widest transition-colors"
          >
            Back to top
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
