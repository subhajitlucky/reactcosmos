import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Atom, Map, FlaskConical, Info, Moon, Sun } from 'lucide-react';
import { cn } from '../../utils/cn';

const Navbar = () => {
  const location = useLocation();
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme !== null ? savedTheme === 'dark' : true;
  });

  const applyTheme = (dark: boolean) => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Initialize theme on mount
  useEffect(() => {
    applyTheme(isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    applyTheme(newTheme);
  };

  const navItems = [
    { path: '/', label: 'Nexus', icon: Atom },
    { path: '/learn', label: 'Pathway', icon: Map },
    { path: '/playground', label: 'Lab', icon: FlaskConical },
    { path: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-background/80 backdrop-blur-md border-b border-border z-50 transition-premium">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-sm tracking-tight group">
          <div className="w-6 h-6 bg-foreground rounded-md flex items-center justify-center transition-premium group-hover:rotate-12">
            <Atom className="w-4 h-4 text-background" />
          </div>
          <span className="hidden sm:block">React Cosmos</span>
        </Link>
        
        <div className="flex items-center gap-1">
          <div className="flex bg-muted p-1 rounded-lg border border-border">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-3 py-1.5 rounded-md text-[13px] font-medium transition-premium",
                    isActive 
                      ? "bg-background text-foreground shadow-sm border border-border" 
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden md:block">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="w-px h-4 bg-border mx-2" />

          <button 
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-premium"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
