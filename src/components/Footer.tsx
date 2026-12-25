import React from 'react';
import { Link } from 'react-router-dom';
import { ForjaLogo } from '@/components/ForjaLogo';
import { gymConfig } from '@/config/gymConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#27272A] bg-[#18181B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <ForjaLogo />
          <p className="mt-2 text-xs text-[#A1A1AA]">
            {gymConfig.address.street} • {gymConfig.address.cityState}
          </p>
          <p className="mt-1 text-xs text-[#71717A]">
            © {currentYear} {gymConfig.name}. Todos os direitos reservados.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#A1A1AA]">
          <Link to="/termos" className="transition-colors hover:text-[#FAFAFA]">
            Termos de Uso
          </Link>
          <Link to="/privacidade" className="transition-colors hover:text-[#FAFAFA]">
            Política de Privacidade
          </Link>
          <Link to="/login" className="font-medium text-[#FB923C] transition-colors hover:text-[#F97316]">
            Área do Aluno
          </Link>
        </div>
      </div>
    </footer>
  );
};
