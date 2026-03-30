import React, { useMemo } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Download, Verified, Star, TrendingDown, ChevronRight, Lightbulb, Trash2 } from 'lucide-react';
import { usePerformanceStore } from '@/src/services/store';
import { GRADE_THRESHOLDS } from '@/src/types';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Cell as PieCell
} from 'recharts';
import { cn } from '@/src/lib/utils';

export default function DashboardPage() {
  const { lastReport, clearReport } = usePerformanceStore();

  const insights = useMemo(() => {
    if (!lastReport) return null;
    
    const sorted = [...lastReport.subjects].sort((a, b) => b.marks - a.marks);
    const best = sorted[0];
    const weak = sorted[sorted.length - 1];
    
    const gradeInfo = GRADE_THRESHOLDS.find(t => lastReport.percentage >= t.min) || GRADE_THRESHOLDS[GRADE_THRESHOLDS.length - 1];
    
    return { best, weak, gradeInfo };
  }, [lastReport]);

  if (!lastReport) {
    return <Navigate to="/input" replace />;
  }

  const chartData = lastReport.subjects.map(s => ({
    name: s.name.split(' ')[0], // Shorten name for axis
    fullName: s.name,
    marks: s.marks
  }));

  const pieData = useMemo(() => {
    if (!lastReport) return [];
    const high = lastReport.subjects.filter(s => s.marks >= 80).length;
    const moderate = lastReport.subjects.filter(s => s.marks >= 60 && s.marks < 80).length;
    const low = lastReport.subjects.filter(s => s.marks < 60).length;
    const total = lastReport.subjects.length;

    return [
      { name: 'High Proficiency', value: Math.round((high / total) * 100), color: '#0040a1' },
      { name: 'Moderate', value: Math.round((moderate / total) * 100), color: '#dae2ff' },
      { name: 'Needs Review', value: Math.round((low / total) * 100), color: '#dfe3e8' },
    ].filter(d => d.value > 0);
  }, [lastReport]);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-32">
      {/* Profile Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 shadow-sm border border-outline-variant/10 mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <span className="font-body text-xs tracking-widest uppercase text-on-surface-variant/70 font-bold">Academic Performance Profile</span>
            <h2 className="font-headline font-extrabold text-4xl tracking-tight text-on-surface">{lastReport.studentName}</h2>
            <p className="text-on-surface-variant font-medium">Academic Year: {lastReport.academicYear}</p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1">
            <div className="bg-secondary-container text-on-secondary-container px-6 py-3 rounded-2xl flex items-center gap-3">
              <Verified className="text-secondary" size={24} fill="currentColor" />
              <span className="font-headline font-extrabold text-2xl uppercase tracking-tighter">Grade {lastReport.grade}</span>
            </div>
            <span className="font-body text-[10px] uppercase tracking-widest text-secondary font-bold md:mr-4">Top Performance Tier</span>
          </div>
        </div>
      </motion.div>

      {/* Performance Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Key Metrics Card */}
        <div className="md:col-span-4 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10 h-full flex flex-col justify-between"
          >
            <div>
              <h3 className="font-headline font-bold text-lg mb-8">Aggregate Performance</h3>
              <div className="space-y-10">
                <div>
                  <span className="font-body text-[11px] uppercase tracking-[0.15em] text-on-surface-variant font-bold">Total Marks</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-headline font-extrabold text-4xl text-on-surface">{lastReport.totalMarks}</span>
                    <span className="text-on-surface-variant/60 font-medium">/ {lastReport.maxMarks}</span>
                  </div>
                </div>
                <div>
                  <span className="font-body text-[11px] uppercase tracking-[0.15em] text-on-surface-variant font-bold">Overall Percentage</span>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="font-headline font-extrabold text-6xl text-primary">{lastReport.percentage}%</span>
                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-lg font-bold text-xs">+2.4% vs last term</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 pt-8 border-t border-outline-variant/10 space-y-4">
              <button className="w-full bg-on-surface text-surface py-4 rounded-xl font-body font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <Download size={18} />
                Download Full Transcript
              </button>
              <button 
                onClick={() => {
                  if (confirm('Are you sure you want to reset all data?')) {
                    clearReport();
                  }
                }}
                className="w-full text-error py-2 rounded-xl font-body font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-error-container/20 transition-colors"
              >
                <Trash2 size={14} />
                Reset All Data
              </button>
            </div>
          </motion.div>
        </div>

        {/* Subject Marks Bar Chart Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-8 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <h3 className="font-headline font-bold text-lg">Subject Proficiency</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold font-body uppercase text-on-surface-variant">Core Theory</span>
              <span className="px-3 py-1 bg-primary/10 rounded-full text-[10px] font-bold font-body uppercase text-primary">Practical Lab</span>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e8ee" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#737785', fontSize: 10, fontWeight: 700 }}
                  dy={10}
                />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  cursor={{ fill: '#f1f4fa' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px rgba(24,28,32,0.08)' }}
                  formatter={(value: number) => [`${value} pts`, 'Score']}
                  labelFormatter={(label) => chartData.find(d => d.name === label)?.fullName || label}
                />
                <Bar dataKey="marks" radius={[8, 8, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#0040a1' : '#dae2ff'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Score Distribution Pie Chart Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-5 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10"
        >
          <h3 className="font-headline font-bold text-lg mb-8">Score Distribution</h3>
          <div className="flex flex-col sm:flex-row items-center justify-around gap-8">
            <div className="relative w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <PieCell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-headline font-extrabold text-3xl">{lastReport.grade}</span>
                <span className="font-body text-[10px] text-on-surface-variant font-extrabold uppercase tracking-widest">Average</span>
              </div>
            </div>
            <div className="space-y-4">
              {pieData.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}></div>
                  <span className="font-body text-xs font-semibold text-on-surface">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Insights Section */}
        <div className="md:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Best Subject */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-secondary/5 p-6 rounded-2xl border border-secondary/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-secondary/10 text-secondary px-2 py-1 rounded text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <Star size={12} fill="currentColor" />
                    Best Performer
                  </span>
                </div>
                <h4 className="font-headline font-extrabold text-xl mb-2 text-on-surface">{insights?.best.name}</h4>
                <p className="text-on-surface-variant text-sm font-medium leading-relaxed">
                  Exceptional mastery of {insights?.best.name}. Currently leading the cohort performance metrics.
                </p>
              </div>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-headline font-extrabold text-3xl text-secondary">{insights?.best.marks}</span>
                <span className="text-secondary/60 text-sm font-bold">%</span>
              </div>
            </motion.div>

            {/* Weakest Subject */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-tertiary/5 p-6 rounded-2xl border border-tertiary/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-tertiary/10 text-tertiary px-2 py-1 rounded text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <TrendingDown size={12} />
                    Needs Focus
                  </span>
                </div>
                <h4 className="font-headline font-extrabold text-xl mb-2 text-on-surface">{insights?.weak.name}</h4>
                <p className="text-on-surface-variant text-sm font-medium leading-relaxed">
                  Foundational concepts are solid; refinement in derivation techniques is recommended.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-baseline gap-1">
                  <span className="font-headline font-extrabold text-3xl text-tertiary">{insights?.weak.marks}</span>
                  <span className="text-tertiary/60 text-sm font-bold">%</span>
                </div>
                <button className="text-tertiary font-bold text-[10px] uppercase underline tracking-wider hover:text-tertiary/80 transition-colors">
                  Book Tutor
                </button>
              </div>
            </motion.div>
          </div>

          {/* Academic Projection / Recommendation Message */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-primary p-8 rounded-2xl text-on-primary flex flex-col sm:flex-row items-center gap-8 shadow-lg shadow-primary/20"
          >
            <div className="hidden sm:flex shrink-0 w-16 h-16 rounded-2xl bg-white/10 items-center justify-center">
              <Lightbulb size={32} fill="currentColor" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-headline font-bold text-lg mb-2">Academic Roadmap</h3>
              <p className="text-on-primary/90 text-sm font-medium leading-relaxed">
                {lastReport.studentName}, {insights?.gradeInfo.description} To secure a high distinction, consider allocating 2 additional hours weekly to {insights?.weak.name} concepts.
              </p>
            </div>
            <ChevronRight className="opacity-40 hidden sm:block" size={32} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
