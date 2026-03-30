import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, FileEdit, BarChart3, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/input', label: 'Assessments', icon: FileEdit },
    { path: '/dashboard', label: 'Insights', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary-container selection:text-on-primary-container">
      <header className="w-full top-0 sticky z-50 bg-surface-container-low/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex items-center justify-between px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            {!isHome && (
              <button 
                onClick={() => navigate(-1)}
                className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-container-high transition-colors text-primary"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <Link to="/" className="font-headline font-extrabold tracking-tight text-primary text-xl">
              The Academic Atelier
            </Link>
          </div>
          
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "font-body text-[14px] tracking-wide transition-colors px-2 py-1 rounded-lg",
                    location.pathname === item.path 
                      ? "text-primary font-bold" 
                      : "text-on-surface-variant hover:bg-surface-container-high"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden border-2 border-primary-container">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyHzm7vFLFhfVEDKRk4z8e8r4hllL2g2MUiW42Yfcz8-Xfn7RFe4Ti9tUlVTtyk1bT2kExx2U2kiHyhMmN3Sr4pY9HilN4pzqW3120xSMHbbVvLB1JlvcrBZBVxV2a7xdN2wufJ0PW9E5b91EYVfHmWKdsgrZSGZSvm543idCHpf6R2mdbCjRm0LpiLudbBvSs3bJ58-k888xuPrtKzlETO8eU0tEwnh7Pusx_th6HFlHG-w3PNJjM2GzKFGjJAz2J2MmYhHWcpwg" 
                alt="Student Profile"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Mobile Navigation */}
      <footer className="md:hidden">
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface-container-lowest/70 backdrop-blur-xl border-t border-outline-variant/10 shadow-[0_-8px_32px_rgba(24,28,32,0.04)] rounded-t-3xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center px-6 py-2 transition-all duration-300",
                  isActive 
                    ? "bg-primary text-on-primary rounded-full scale-110" 
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                <Icon size={20} />
                <span className="font-body text-[11px] font-semibold tracking-wider uppercase mt-1">
                  {item.label === 'Assessments' ? 'Input' : item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
