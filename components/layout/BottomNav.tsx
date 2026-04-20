import Link from 'next/link';

export function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe border-t border-outline-variant/10 shadow-2xl bg-white/90 dark:bg-slate-950/90 backdrop-blur-lg rounded-t-2xl">
      <Link href="/feed" className="flex flex-col items-center justify-center text-primary dark:text-primary-fixed bg-primary-container/30 rounded-xl px-4 py-1 scale-110 transition-transform font-label text-[10px] uppercase tracking-widest active:bg-surface-container">
        <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
        Explore
      </Link>
      <Link href="#" className="flex flex-col items-center justify-center text-on-surface-variant font-label text-[10px] uppercase tracking-widest active:bg-surface-container hover:text-primary transition-colors">
        <span className="material-symbols-outlined mb-1">bookmark</span>
        Saved
      </Link>
      <Link href="#" className="flex flex-col items-center justify-center text-on-surface-variant font-label text-[10px] uppercase tracking-widest active:bg-surface-container hover:text-primary transition-colors">
        <span className="material-symbols-outlined mb-1">edit_note</span>
        Apply
      </Link>
      <Link href="/profile" className="flex flex-col items-center justify-center text-on-surface-variant font-label text-[10px] uppercase tracking-widest active:bg-surface-container hover:text-primary transition-colors">
        <span className="material-symbols-outlined mb-1">person</span>
        Profile
      </Link>
    </nav>
  );
}
