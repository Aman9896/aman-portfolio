import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] rounded-full bg-teal-500/10 blur-[120px] dark:bg-teal-500/5" />
        <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] dark:bg-navy-700/20" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] dark:opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#2e4b7d 0.5px, transparent 0.5px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 shadow-sm shadow-teal-500/5 group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse" />
          <span className="text-teal-600 dark:text-teal-400 text-sm font-bold tracking-tight">
            Available for Internships
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="space-y-4"
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-slate-900 dark:text-white tracking-tighter leading-[0.9]">
            Aman
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">Niranjani</span>
          </h1>
        </motion.div>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 text-xl md:text-2xl text-slate-700 dark:text-navy-100 font-bold tracking-tight"
        >
          Computer Science Student · Problem Solver · Developer
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6 text-lg md:text-xl text-slate-600 dark:text-navy-300 max-w-3xl mx-auto leading-relaxed font-medium"
        >
          3rd Year B.Tech CSE at <span className="text-slate-900 dark:text-white font-bold underline decoration-teal-500 decoration-2 underline-offset-4">Lovely Professional University</span>. 
          Passionate about DSA, scalable backend logic, and turning complex data into visual stories.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <button
            onClick={() => scrollTo("#projects")}
            className="group px-10 py-4 rounded-2xl bg-slate-900 dark:bg-teal-500 text-white dark:text-navy-950 font-bold text-base hover:scale-105 transition-all shadow-xl shadow-slate-900/10 dark:shadow-teal-500/20 cursor-pointer"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="px-10 py-4 rounded-2xl bg-white dark:bg-white/5 text-slate-900 dark:text-white font-bold text-base border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all cursor-pointer shadow-sm"
          >
            Say Hello
          </button>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-14 flex items-center justify-center gap-6"
        >
          {[
            { icon: <Github size={22} />, href: "https://github.com/Aman9896", label: "GitHub" },
            { icon: <Linkedin size={22} />, href: "https://www.linkedin.com/in/aman-niranjani", label: "LinkedIn" },
            { icon: <Mail size={22} />, href: "mailto:niranjaniaman923@gmail.com", label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-navy-200 hover:text-teal-500 dark:hover:text-teal-400 hover:border-teal-500/30 dark:hover:bg-teal-500/5 transition-all shadow-sm"
            >
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={() => scrollTo("#about")}
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-slate-400 dark:text-navy-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors cursor-pointer"
        >
          <ArrowDown size={24} />
        </motion.button>
      </motion.div>
    </section>
  );
}

