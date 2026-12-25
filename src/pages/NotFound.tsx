import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ForjaLogo } from '@/components/ForjaLogo';

const NotFound: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#18181B] px-4 text-center text-[#FAFAFA]">
      <ForjaLogo />
      <h1 className="mt-8 font-heading text-5xl font-extrabold text-[#F97316]">404</h1>
      <p className="mt-3 text-lg font-medium text-[#D4D4D8]">
        Página não encontrada.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#EA580C]"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para o início
      </Link>
    </div>
  );
};

export default NotFound;
