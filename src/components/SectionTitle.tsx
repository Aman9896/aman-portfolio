interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="mb-12 md:mb-16 animate-in slide-in-from-left duration-700">
      <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
        {title}
        <span className="text-teal-500">.</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-600 dark:text-navy-300 text-base md:text-lg max-w-xl font-medium">
          {subtitle}
        </p>
      )}
      <div className="mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-teal-500 to-teal-400" />
    </div>
  );
}

