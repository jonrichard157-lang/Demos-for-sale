import { useEffect, useState } from 'react';
import { clinica } from '../config/clinica';
import { Logo } from './Logo';
import { WhatsAppButton } from './ui/WhatsAppButton';

export function Header() {
  const t = clinica.textos.header;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${scrolled || open ? 'bg-creme/85 shadow-[0_1px_0_var(--rosa-pastel)] backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <a href="#topo" className="shrink-0" onClick={() => setOpen(false)}><Logo /></a>

        <nav aria-label={clinica.textos.geral.rotuloNav} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem]">
            {t.nav.map((n) => (
              <li key={n.ancora}><a href={`#${n.ancora}`} className="py-2 transition-colors hover:text-vinho">{n.rotulo}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block"><WhatsAppButton message={clinica.textos.hero.mensagemWhatsApp} label={t.cta} className="min-h-11! px-5! py-2! text-sm" /></span>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-vinho-escuro hover:bg-rosa-pastel lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.menuFechar : t.menuAbrir}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id="menu-mobile" aria-label={clinica.textos.geral.rotuloNav} hidden={!open} className="border-t border-rosa-pastel px-5 pb-6 lg:hidden">
        <ul className="flex flex-col">
          {t.nav.map((n) => (
            <li key={n.ancora}>
              <a href={`#${n.ancora}`} onClick={() => setOpen(false)} className="block border-b border-rosa-pastel/70 py-4 font-serif text-xl">{n.rotulo}</a>
            </li>
          ))}
        </ul>
        <WhatsAppButton message={clinica.textos.hero.mensagemWhatsApp} label={t.cta} className="mt-6 w-full" />
      </nav>
    </header>
  );
}
