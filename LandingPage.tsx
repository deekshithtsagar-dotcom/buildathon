import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, History, TrendingUp, BookOpen, FileText } from 'lucide-react';
import { usePerformanceStore } from '@/src/services/store';
import { motion } from 'motion/react';

export default function LandingPage() {
  const { lastReport } = usePerformanceStore();

  return (
    <div className="max-w-7xl mx-auto px-6 pt-12 pb-32">
      <section className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body text-[11px] font-bold tracking-widest uppercase mb-6">
            Academic Excellence
          </span>
          <h2 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-on-surface mb-6 leading-[0.95]">
            Student Performance <span className="text-primary italic">Dashboard</span>
          </h2>
          <p className="text-on-surface-variant text-xl max-w-xl mb-10 leading-relaxed">
            Analyze academic performance easily. Transform raw data into meaningful editorial insights for personalized learning journeys.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link 
              to="/input"
              className="w-full sm:w-auto px-10 py-4 bg-primary text-on-primary rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-all active:scale-95 shadow-xl shadow-primary/20"
            >
              Start
              <ArrowRight size={20} />
            </Link>
            {lastReport && (
              <Link 
                to="/dashboard"
                className="w-full sm:w-auto px-8 py-4 border-2 border-outline-variant/30 text-primary rounded-full font-bold text-lg hover:bg-surface-container-low transition-all flex items-center justify-center gap-2"
              >
                <History size={20} />
                View Last Report
              </Link>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-container/30 rounded-full blur-3xl -z-10"></div>
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0_32px_64px_rgba(24,28,32,0.06)] relative overflow-hidden border border-outline-variant/10">
            <div className="flex justify-between items-start mb-12">
              <div>
                <p className="font-body text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Global GPA</p>
                <p className="font-headline text-6xl font-extrabold">3.92</p>
              </div>
              <div className="px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold flex items-center gap-1">
                <TrendingUp size={14} />
                +12%
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold text-on-surface-variant">
                  <span>Mathematics</span>
                  <span className="text-primary">A+</span>
                </div>
                <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-gradient-to-r from-primary to-primary-container"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold text-on-surface-variant">
                  <span>Data Analysis</span>
                  <span className="text-primary">A</span>
                </div>
                <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full w-[70%] bg-gradient-to-r from-primary to-primary-container"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl hover:bg-surface-container-low transition-all group atmospheric-shadow border border-outline-variant/10">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="max-w-sm">
              <TrendingUp className="text-primary mb-4" size={32} />
              <h3 className="font-headline text-2xl font-bold mb-4">Strategic Insights</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                Deep dive into subject-specific metrics. Identify patterns in learning progress and predict future academic outcomes with editorial precision.
              </p>
              <Link to="/dashboard" className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                Explore Metrics <ArrowRight size={16} />
              </Link>
            </div>
            <div className="flex-1 bg-surface-container-low rounded-lg p-6 flex flex-col justify-center gap-4">
              {[
                { color: 'bg-secondary', width: 'w-3/4' },
                { color: 'bg-primary', width: 'w-1/2' },
                { color: 'bg-error', width: 'w-1/4' }
              ].map((bar, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={cn("w-2 h-2 rounded-full", bar.color)}></div>
                  <div className="h-2 flex-1 bg-surface-container-high rounded-full overflow-hidden">
                    <div className={cn("h-full", bar.color, bar.width)}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-xl hover:bg-surface-container-low transition-all atmospheric-shadow flex flex-col justify-between border border-outline-variant/10">
          <div>
            <BookOpen className="text-primary mb-4" size={32} />
            <h3 className="font-headline text-2xl font-bold mb-2">Assessments</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">Track every quiz, exam, and assignment in a unified timeline.</p>
          </div>
          <div className="mt-8 flex -space-x-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-surface-container-lowest bg-surface-container-high overflow-hidden">
                <img className="w-full h-full object-cover" src={`https://picsum.photos/seed/student${i}/100/100`} alt="Student" />
              </div>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest bg-primary text-on-primary flex items-center justify-center text-xs font-bold">
              12+
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low rounded-[2.5rem] p-12 text-center border border-outline-variant/10">
        <h2 className="font-headline text-3xl font-bold mb-4">Ready to reach the next level?</h2>
        <p className="text-on-surface-variant max-w-lg mx-auto mb-10">
          Join 5,000+ students using The Academic Atelier to refine their study habits and achieve top-tier results.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <input 
            className="w-full px-6 py-4 rounded-full bg-surface-container-lowest border-none focus:ring-2 focus:ring-primary/20 font-body text-sm" 
            placeholder="Your academic email" 
            type="email"
          />
          <button className="w-full sm:w-auto px-8 py-4 bg-primary text-on-primary rounded-full font-bold whitespace-nowrap hover:bg-primary/90 transition-all">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
