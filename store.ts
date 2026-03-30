import { useState, useEffect } from 'react';
import { PerformanceData, GRADE_THRESHOLDS } from '../types';

const STORAGE_KEY = 'academic_atelier_report';

export function usePerformanceStore() {
  const [lastReport, setLastReport] = useState<PerformanceData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setLastReport(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse stored report', e);
      }
    }
  }, []);

  const saveReport = (data: Omit<PerformanceData, 'totalMarks' | 'maxMarks' | 'percentage' | 'grade' | 'timestamp'>) => {
    const totalMarks = data.subjects.reduce((sum, s) => sum + s.marks, 0);
    const maxMarks = data.subjects.length * 100;
    const percentage = (totalMarks / maxMarks) * 100;
    
    const gradeInfo = GRADE_THRESHOLDS.find(t => percentage >= t.min) || GRADE_THRESHOLDS[GRADE_THRESHOLDS.length - 1];
    
    const report: PerformanceData = {
      ...data,
      totalMarks,
      maxMarks,
      percentage: parseFloat(percentage.toFixed(1)),
      grade: gradeInfo.grade,
      timestamp: Date.now(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(report));
    setLastReport(report);
    return report;
  };

  const clearReport = () => {
    localStorage.removeItem(STORAGE_KEY);
    setLastReport(null);
  };

  return { lastReport, saveReport, clearReport };
}
