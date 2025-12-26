import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Playground from './pages/Playground';
import About from './pages/About';
import Footer from './components/layout/Footer';
import { TOPICS } from './data/topics';

// 🚀 Senior Optimization: Bulk Dynamic Imports
// Vite finds all .tsx files in the topics folder and prepares them for lazy loading.
const topicModules = import.meta.glob<React.ComponentType>('./pages/topics/*.tsx');

// Map filenames to the lazy-loaded components
const topicComponents: Record<string, React.LazyExoticComponent<React.ComponentType>> = {};
Object.keys(topicModules).forEach((path) => {
  // Extract filename like "WhatIsReact" from "./pages/topics/WhatIsReact.tsx"
  const name = path.split('/').pop()?.replace('.tsx', '');
  if (name && name !== 'TopicWrapper') {
    topicComponents[name] = lazy(topicModules[path] as unknown as () => Promise<{ default: React.ComponentType }>);
  }
});

// Helper to convert kebab-case (what-is-react) to PascalCase (WhatIsReact)
const toPascalCase = (str: string) => 
  str.replace(/(^|-)([a-z])/g, (_, __, letter) => letter.toUpperCase());

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col transition-colors duration-300">
        <Navbar />
        
        <main className="flex-grow">
          <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-background">
              <div className="w-8 h-8 border-2 border-react border-t-transparent rounded-full animate-spin" />
            </div>
          }>
            <Routes>
              {/* Core Platform Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/playground" element={<Playground />} />
              <Route path="/about" element={<About />} />
              
              {/* 🚀 Dynamic Topic Routing */}
              {TOPICS.map((topic) => {
                const ComponentName = toPascalCase(topic.id);
                const Component = topicComponents[ComponentName];
                
                return Component ? (
                  <Route 
                    key={topic.id} 
                    path={`/topic/${topic.id}`} 
                    element={<Component />} 
                  />
                ) : null;
              })}
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
