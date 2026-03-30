import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Info, AlertTriangle, RotateCcw, BadgeCheck, Calendar } from 'lucide-react';
import { usePerformanceStore } from '@/src/services/store';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const INITIAL_SUBJECTS = [
  { name: 'Theoretical Physics', marks: '' },
  { name: 'Renaissance Literature', marks: '' },
  { name: 'Econometrics', marks: '' },
  { name: 'Molecular Biology', marks: '' },
  { name: 'Game Theory', marks: '' },
];

export default function InputPage() {
  const navigate = useNavigate();
  const { saveReport } = usePerformanceStore();
  
  const [studentName, setStudentName] = useState('');
  const [academicYear, setAcademicYear] = useState('2025-2026');
  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showWarning, setShowWarning] = useState(false);

  const handleSubjectChange = (index: number, field: 'name' | 'marks', value: string) => {
    const newSubjects = [...subjects];
    newSubjects[index] = { ...newSubjects[index], [field]: value };
    setSubjects(newSubjects);
    
    // Clear error for this field
    if (errors[`subject-${index}-${field}`]) {
      const newErrors = { ...errors };
      delete newErrors[`subject-${index}-${field}`];
      setErrors(newErrors);
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!studentName.trim()) newErrors.studentName = 'Identity verification required';
    
    subjects.forEach((s, i) => {
      if (!s.name.trim()) newErrors[`subject-${i}-name`] = 'Required';
      if (s.marks === '') {
        newErrors[`subject-${i}-marks`] = 'Required';
      } else {
        const marks = Number(s.marks);
        if (isNaN(marks) || marks < 0 || marks > 100) {
          newErrors[`subject-${i}-marks`] = 'Range: 0-100';
        }
      }
    });

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    setShowWarning(!isValid);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      saveReport({
        studentName,
        academicYear,
        subjects: subjects.map(s => ({ name: s.name, marks: Number(s.marks) })),
      });
      navigate('/dashboard');
    }
  };

  const handleReset = () => {
    setStudentName('');
    setSubjects(INITIAL_SUBJECTS);
    setErrors({});
    setShowWarning(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <section className="lg:col-span-5 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <span className="font-body text-[11px] font-bold tracking-[0.2em] text-primary uppercase bg-primary-container/30 px-3 py-1 rounded-full">
              Academic Curator
            </span>
            <h2 className="font-headline text-5xl md:text-6xl font-extrabold text-on-surface tracking-tighter mt-4 leading-none">
              Refine the <br/><span className="text-primary italic">Portfolio.</span>
            </h2>
            <p className="text-on-surface-variant text-lg mt-6 max-w-md leading-relaxed">
              Input the quantitative metrics below to synthesize a comprehensive performance visualization.
            </p>
          </motion.div>
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-[0_-8px_32px_rgba(24,28,32,0.04)] bg-surface-container-low hidden lg:block">
            <img 
              className="w-full h-full object-cover mix-blend-multiply opacity-80" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8-y-8GVenqC3mmiXv622195OELVlOH4Y7Zl7WmdMvneJxFtXlUK-dF46VereInyxFg2leqXlPfLMDk7a1PMREtS0isyDlJscSHTXzRxrvL58whdW_BycmM1n9LKv5VCp7k7-qTK0W5gyQQRKYQUmtb7UQM0WamhptI-yeJPFrz_5MYHd70sFyvhVco_A0g7VFq3xLJtN1Y_n9CLqBQyqwh94gZh_8HYjH63guNXAQRpNZ-5esNPS1EdYoAf6_tVJgOZwigD6K9nk" 
              alt="Study Space"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
          </div>
        </section>

        <section className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_-8px_32px_rgba(24,28,32,0.04)] border border-outline-variant/10">
              <div className="mb-10">
                <label className="font-body text-[11px] font-bold tracking-wider uppercase text-on-surface-variant mb-2 block" htmlFor="student_name">
                  Student Identity
                </label>
                <div className="relative">
                  <input 
                    className={cn(
                      "w-full bg-surface-container-low border-2 border-transparent rounded-xl px-6 py-4 text-on-surface font-body focus:ring-0 transition-all placeholder:text-outline/40",
                      errors.studentName ? "border-error bg-error-container/10" : "focus:border-primary"
                    )}
                    id="student_name" 
                    placeholder="Enter Full Name" 
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                  <BadgeCheck className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/30" size={20} />
                </div>
                {errors.studentName && <p className="text-error text-[12px] mt-2 font-medium">{errors.studentName}</p>}
              </div>

              <div className="space-y-6">
                <h3 className="font-headline text-xl font-bold text-on-surface flex items-center gap-2">
                  <span className="w-2 h-8 bg-primary rounded-full"></span>
                  Academic Dimensions
                </h3>
                
                <div className="space-y-4">
                  {subjects.map((subject, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start group pb-4 border-b border-outline-variant/10 last:border-b-0">
                      <div className="md:col-span-7">
                        <label className="font-body text-[10px] font-bold text-outline uppercase tracking-widest mb-1 block">
                          Subject 0{index + 1}
                        </label>
                        <input 
                          className={cn(
                            "w-full bg-surface-container-low border-2 border-transparent rounded-xl px-4 py-3 text-on-surface font-body focus:bg-white transition-all",
                            errors[`subject-${index}-name`] ? "border-error" : "focus:border-primary"
                          )}
                          placeholder="e.g. Mathematics" 
                          type="text"
                          value={subject.name}
                          onChange={(e) => handleSubjectChange(index, 'name', e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-5">
                        <label className="font-body text-[10px] font-bold text-outline uppercase tracking-widest mb-1 block">
                          Marks (0-100)
                        </label>
                        <div className="relative">
                          <input 
                            className={cn(
                              "w-full bg-surface-container-low border-2 border-transparent rounded-xl px-4 py-3 text-on-surface font-body focus:bg-white transition-all pr-12",
                              errors[`subject-${index}-marks`] ? "border-error" : "focus:border-primary"
                            )}
                            max="100" 
                            min="0" 
                            placeholder="00" 
                            type="number"
                            value={subject.marks}
                            onChange={(e) => handleSubjectChange(index, 'marks', e.target.value)}
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-outline uppercase">pts</span>
                        </div>
                        {errors[`subject-${index}-marks`] && <p className="text-error text-[10px] mt-1 font-medium">{errors[`subject-${index}-marks`]}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <button 
                  type="button"
                  onClick={handleReset}
                  className="w-full md:w-auto text-on-surface-variant hover:text-on-surface font-bold text-[14px] px-6 py-4 transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} />
                  Reset Fields
                </button>
                <button 
                  type="submit"
                  className="w-full md:w-auto bg-primary hover:bg-primary/90 text-on-primary font-bold px-10 py-4 rounded-full transition-all active:scale-[0.98] flex items-center justify-center gap-3 shadow-lg shadow-primary/20"
                >
                  Generate Dashboard
                  <TrendingUp size={20} />
                </button>
              </div>
            </div>

            {showWarning && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-error-container/30 border-l-4 border-error p-4 rounded-xl flex items-start gap-4"
              >
                <AlertTriangle className="text-error shrink-0" size={24} />
                <div>
                  <p className="font-body text-[12px] font-bold text-error uppercase tracking-wider">Constraint Violation</p>
                  <p className="text-on-error-container text-[13px] font-medium leading-relaxed">
                    Ensure all quantitative values are positive integers between 0 and 100 before synthesizing.
                  </p>
                </div>
              </motion.div>
            )}

            <div className="flex items-center gap-3 text-on-surface-variant/60 px-4">
              <Info size={18} />
              <span className="text-[12px] font-medium">All subjects are weighed equally. Data is stored locally.</span>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
