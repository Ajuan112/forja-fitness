import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { gymConfig } from '@/config/gymConfig';

const Privacidade: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#18181B] text-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#FB923C] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para o início
        </Link>

        <h1 className="mt-6 font-heading text-3xl font-bold text-[#FAFAFA]">
          Política de Privacidade
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Última atualização: {new Date().getFullYear()} • {gymConfig.name}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
          <section>
            <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
              1. Dados Coletados
            </h2>
            <p className="mt-2">
              Coletamos apenas os dados necessários para identificar você na Área do Aluno e gerenciar seus agendamentos de aulas: nome completo, endereço de e-mail e histórico de reservas realizadas na {gymConfig.name}.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
              2. Uso das Informações
            </h2>
            <p className="mt-2">
              Seus dados são utilizados exclusivamente para autenticação, exibição do seu plano atual e controle de vagas nas aulas coletivas. Não vendemos nem compartilhamos suas informações pessoais com terceiros para fins publicitários.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
              3. Privacidade e Acesso
            </h2>
            <p className="mt-2">
              Cada aluno acessa apenas os seus próprios dados e agendamentos mediante login com e-mail e senha. Caso deseje atualizar ou excluir sua conta, entre em contato pelo e-mail{' '}
              <span className="text-[#FAFAFA]">{gymConfig.email}</span>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacidade;
