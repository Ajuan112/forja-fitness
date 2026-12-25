import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { ForjaLogo } from '@/components/ForjaLogo';
import { useAuth } from '@/contexts/AuthContext';

const navLinks = [
  { label: 'Modalidades', href: '/#modalidades' },
  { label: 'Horários', href: '/#horarios' },
  { label: 'Planos', href: '/#planos' },
  { label: 'Professores', href: '/#professores' },
  { label: 'Contato', href: '/#contato' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (isHome && href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#27272A] bg-[#18181B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="Ir para o início da Forja Fitness">
          <ForjaLogo />
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação principal">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  handleNavClick(item.href);
                }
              }}
              className="text-sm font-medium text-[#D4D4D8] transition-colors hover:text-[#F97316]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Botão Área do Aluno */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to={user ? '/aluno' : '/login'}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
          >
            <User className="h-4 w-4" />
            {user ? 'Minha Área' : 'Área do Aluno'}
          </Link>
        </div>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#27272A] bg-[#1E2025] text-[#FAFAFA] md:hidden"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="border-t border-[#27272A] bg-[#18181B] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    handleNavClick(item.href);
                  } else {
                    setMobileOpen(false);
                  }
                }}
                className="rounded-xl px-3 py-3 text-base font-medium text-[#E4E4E7] transition-colors hover:bg-[#23252B] hover:text-[#F97316]"
              >
                {item.label}
              </a>
            ))}
            <Link
              to={user ? '/aluno' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#EA580C]"
            >
              <User className="h-5 w-5" />
              {user ? 'Minha Área' : 'Área do Aluno'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
