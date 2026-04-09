import { Outlet, Link, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-[0_4px_20px_rgba(0,104,117,0.04)] transition-all duration-300 ease-in-out">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-extrabold tracking-tighter text-cyan-800 font-headline">Yash Hospitals</span>
          </Link>
          <div className="hidden md:flex items-center space-x-8 font-headline tracking-tight font-semibold">
            <Link 
              to="/services" 
              className={`text-slate-600 hover:text-cyan-500 transition-colors ${isActive('/services') ? 'text-cyan-600' : ''}`}
            >
              Services
            </Link>
            <Link 
              to="/specialists" 
              className={`text-slate-600 hover:text-cyan-500 transition-colors ${isActive('/specialists') ? 'text-cyan-600' : ''}`}
            >
              Specialists
            </Link>
            <Link 
              to="/our-story" 
              className={`text-slate-600 hover:text-cyan-500 transition-colors ${isActive('/our-story') ? 'text-cyan-600' : ''}`}
            >
              About Us
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-slate-600 hover:text-primary transition-colors">
              notifications
            </button>
            <button className="clinical-glow text-on-primary px-6 py-2.5 rounded-full font-headline font-bold text-sm shadow-[0_10px_20px_-5px_rgba(13,168,188,0.4)] transition-transform hover:scale-105 active:scale-95">
              Book Appointment
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        <Outlet />
      </main>

      {/* Sticky FAB */}
      <button className="fixed bottom-10 right-10 z-[60] clinical-glow text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-transform group">
        <span className="material-symbols-outlined text-4xl">calendar_month</span>
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-on-surface text-white px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">Book Now</span>
      </button>

      {/* Footer */}
      <footer className="w-full py-12 px-8 bg-slate-50 border-t border-slate-100">
        <div className="flex flex-col items-center justify-center space-y-8 max-w-7xl mx-auto">
          <div className="text-lg font-bold text-slate-900 font-headline">Yash Hospitals</div>
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="/services" className="text-slate-500 hover:text-cyan-600 font-label text-sm tracking-wide transition-colors">Services</Link>
            <Link to="/specialists" className="text-slate-500 hover:text-cyan-600 font-label text-sm tracking-wide transition-colors">Specialists</Link>
            <Link to="/our-story" className="text-slate-500 hover:text-cyan-600 font-label text-sm tracking-wide transition-colors">Our Story</Link>
            <a href="#" className="text-slate-500 hover:text-cyan-600 font-label text-sm tracking-wide transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-cyan-600 font-label text-sm tracking-wide transition-colors">Contact</a>
          </div>
          <div className="flex gap-6">
            <span className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors cursor-pointer">public</span>
            <span className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors cursor-pointer">chat</span>
            <span className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors cursor-pointer">share</span>
          </div>
          <div className="text-slate-500 font-label text-sm tracking-wide">© 2024 Yash Hospitals. The Digital Sanctuary.</div>
        </div>
      </footer>
    </>
  );
}

export default Layout;