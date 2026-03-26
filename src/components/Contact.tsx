import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { Mail, Github, Linkedin, Send, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: "Email",
      value: "niranjaniaman923@gmail.com",
      href: "mailto:niranjaniaman923@gmail.com",
    },
    {
      icon: <Linkedin size={24} />,
      label: "LinkedIn",
      value: "aman-niranjani",
      href: "https://www.linkedin.com/in/aman-niranjani",
    },
    {
      icon: <Github size={24} />,
      label: "GitHub",
      value: "Aman9896",
      href: "https://github.com/Aman9896",
    },
  ];

  return (
    <SectionWrapper id="contact" className="bg-white dark:bg-transparent transition-colors duration-300">
      <SectionTitle
        title="Get in Touch"
        subtitle="I'm always open to discussing new opportunities or projects"
      />

      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-8 rounded-3xl bg-slate-900 text-white dark:bg-teal-500 dark:text-navy-950 shadow-xl shadow-slate-900/20 dark:shadow-teal-500/10 transition-all duration-300">
            <h3 className="text-2xl font-black mb-4 flex items-center gap-3">
              <MessageSquare size={28} />
              Let's talk!
            </h3>
            <p className="text-slate-300 dark:text-navy-900 font-bold mb-8 leading-relaxed opacity-90">
              Have a question or want to work together? Feel free to reach out
              through any of these platforms.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60">
                      {item.label}
                    </div>
                    <div className="text-sm font-bold truncate">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <form className="grid gap-6 p-8 rounded-3xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] shadow-sm dark:shadow-none transition-all duration-300">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900 dark:text-white ml-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Aman Niranjani"
                  className="w-full px-5 py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900 dark:text-white ml-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="aman@example.com"
                  className="w-full px-5 py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 dark:text-white ml-1">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="How can I help you?"
                className="w-full px-5 py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all font-medium resize-none"
              />
            </div>

            <button
              type="button"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-slate-900 dark:bg-teal-500 text-white dark:text-navy-950 font-black hover:scale-[1.02] transition-all shadow-lg cursor-pointer"
            >
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
