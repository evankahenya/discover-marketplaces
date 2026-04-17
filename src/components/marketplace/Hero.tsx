import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { Search } from 'lucide-react';
import { FormEvent } from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  image?: string;
  searchValue?: string;
  onSearch?: (query: string) => void;
  onSubmit?: () => void;
}

export function Hero({ title, subtitle, image, searchValue = '', onSearch, onSubmit }: HeroProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.();
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-white pt-32 pb-20 md:pt-40 md:pb-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(241,245,249,0.95),rgba(255,255,255,1)_55%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[36%] border-r border-slate-200/30 opacity-60 [clip-path:polygon(0_0,86%_0,100%_11%,64%_77%,100%_100%,0_100%)]" />
      <div className="pointer-events-none absolute left-0 top-0 h-full w-[36%] opacity-40">
        <div className="absolute left-[-8%] top-[14%] h-px w-[78%] rotate-[42deg] bg-slate-300/80" />
        <div className="absolute left-[-4%] top-[30%] h-px w-[92%] rotate-[57deg] bg-slate-300/70" />
        <div className="absolute left-[3%] top-[2%] h-px w-[62%] rotate-[18deg] bg-slate-300/70" />
        <div className="absolute left-[8%] top-[58%] h-px w-[70%] rotate-[-58deg] bg-slate-300/70" />
        <div className="absolute left-[12%] top-[72%] h-px w-[55%] rotate-[-38deg] bg-slate-300/70" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[34%] overflow-hidden opacity-55">
        <div className="absolute right-[-10%] top-[-4%] h-[54%] w-[90%] bg-slate-200/40 [clip-path:polygon(34%_0,100%_0,78%_100%,0_68%)]" />
        <div className="absolute right-[-8%] top-[8%] h-[78%] w-[88%] bg-slate-200/35 [clip-path:polygon(42%_0,100%_16%,100%_86%,52%_100%,20%_38%)]" />
        <div className="absolute right-[16%] top-[42%] h-[45%] w-[48%] bg-slate-200/30 [clip-path:polygon(0_48%,72%_0,100%_100%,14%_84%)]" />
        {image && (
          <div className="absolute top-0 right-0 h-full w-1/2 opacity-5 blur-3xl">
            <img src={image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="nexus-h1 mx-auto mb-4 max-w-4xl text-[#0F172A]"
          >
            {title}
          </motion.h1>
          {subtitle ? (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="nexus-body-lg mx-auto mb-8 max-w-2xl text-[#64748B]"
            >
              {subtitle}
            </motion.p>
          ) : null}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto max-w-[690px]"
          >
            <form onSubmit={handleSubmit} className="group relative">
              <div className="absolute inset-0 rounded-[12px] bg-slate-900/8 blur-2xl transition-all group-focus-within:bg-slate-900/12" />
              <div className="relative flex items-center gap-3 rounded-[12px] border border-slate-200 bg-white p-2.5 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
                <Search className="ml-4 h-5 w-5 shrink-0 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search services, solutions, or products..."
                  className="min-w-0 flex-1 bg-transparent px-1 py-3 text-[16px] font-normal leading-[1.6] text-[#0F172A] outline-none placeholder:text-[#64748B]"
                  value={searchValue}
                  onChange={(e) => onSearch?.(e.target.value)}
                />
                <Button size="lg" type="submit" className="h-12 shrink-0 rounded-[8px] px-7 text-[14px] font-medium md:px-9">
                  Explore Now
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
