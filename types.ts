export interface SubjectScore {
  name: string;
  marks: number;
}

export interface PerformanceData {
  studentName: string;
  academicYear: string;
  subjects: SubjectScore[];
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  grade: string;
  timestamp: number;
}

export interface GradeThreshold {
  grade: string;
  min: number;
  color: string;
  description: string;
}

export const GRADE_THRESHOLDS: GradeThreshold[] = [
  { grade: 'A+', min: 90, color: 'text-secondary', description: 'Exceptional performance in all core disciplines.' },
  { grade: 'A', min: 80, color: 'text-secondary', description: 'Strong command over subject matter.' },
  { grade: 'B', min: 70, color: 'text-primary', description: 'Good understanding with room for refinement.' },
  { grade: 'C', min: 60, color: 'text-tertiary', description: 'Satisfactory performance, focus needed on key areas.' },
  { grade: 'D', min: 50, color: 'text-error', description: 'Basic understanding, significant improvement required.' },
  { grade: 'F', min: 0, color: 'text-error', description: 'Insufficient performance, urgent intervention needed.' },
];
