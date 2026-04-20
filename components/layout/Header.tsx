import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 border-b-0 w-full px-8 py-4 max-w-screen-2xl mx-auto flex justify-between items-center transition-colors">
      <div className="flex items-center gap-8">
        <Link href="/" className="font-headline text-2xl italic font-bold text-primary dark:text-primary-fixed tracking-tight">
          Alexandria
        </Link>
        <nav className="hidden md:flex gap-6 font-headline text-on-surface">
          <Link href="#" className="text-primary border-b-2 border-primary pb-1 hover:text-primary-container transition-colors opacity-80 scale-95">
            Curations
          </Link>
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            Library
          </Link>
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            Scholarships
          </Link>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <button aria-label="Notifications" className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-low">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button aria-label="History" className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-low">
          <span className="material-symbols-outlined">history_edu</span>
        </button>
        <img 
          alt="Student avatar" 
          className="w-10 h-10 rounded-full border border-outline-variant/30 object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHl65vAE6D1d_4zJTmqg1S2MBmXUO_UYf-Ta4R-x0Eo6apnmE6FFQNKMTthehzKYf-zI72yHuPPL2rLuBee7boox7l_jS4SAlx21RaHZaQOYJVTohuAdKiCJ-xAvRYXGQWQk0znrQkObYdvrkoVWa7YBxXhSuZ0EplzredAZuhmezeqC96MxBcBQWV2_KlU_Ns6UeCnJVtdjfgNfgnZ7wSkk10HORHKAL75vlA24q_9EQDzsXu2QP7EMjDOE5V8L7so97mKf1J3xur"
        />
      </div>
    </header>
  );
}
