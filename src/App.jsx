import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { Suspense, lazy } from 'react';
import { d_logo } from './assets';
import Cursor from './components/Cursor';
import { usePerformance } from './components/PerformanceChecker';

const Preloader = lazy(() => import("./components/Preloader"));
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Works = lazy(() => import('./components/Works'));
const Contact = lazy(() => import('./components/Contact'));
const StarsCanvas = lazy(() => import('./components/Stars'));


const Spinner = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="w-32 h-32 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );
};


function App() {
  const isHighPerformance = usePerformance();

  return (
    <>
      <Preloader
        element={<img src={d_logo} alt="Preloader Logo" style={{ borderRadius: '50px' }} />}
        seconds={2}
      />
      <BrowserRouter>
                <div className="relative z-0 w-screen bg-primary bg-center min-h-screen">
            {isHighPerformance && (
              <Suspense fallback={<Spinner/>}>
                 <div className="absolute inset-0"></div>
                <StarsCanvas />
              </Suspense>
            )}
        <div className="z-0 min-h-screen w-full">
          <div className="bg-hero-pattern bg-cover bg-center">
            {isHighPerformance && window.innerWidth > 768 && <Cursor />}
            <Navbar />
            <Hero />
          </div>
            <Suspense fallback={<Spinner/>}>
              <About />
            </Suspense>
            <Suspense fallback={<Spinner/>}>
              <Experience />
            </Suspense>
            <Suspense fallback={<Spinner/>}>
              <Works />
            </Suspense>
            <Suspense fallback={<Spinner/>}>
              <Contact />
            </Suspense>
          </div>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
