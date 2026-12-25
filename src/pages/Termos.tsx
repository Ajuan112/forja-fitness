import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { gymConfig } from '@/config/gymConfig';

const Termos: React.FC = () => {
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
          Termos de Uso
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Última atualização: {new Date().getFullYear()} • {gymConfig.name}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
          <section>
            <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
              1. Aceitação dos Termos
            </h2>
            <p className="mt-2">
              Ao se cadastrar na Área do Aluno ou contratar um plano da {gymConfig.name}, você concorda com estes Termos de Uso e com as regras internas de convivência e segurança da academia.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
              2. Planos e Pagamentos
            </h2>
            <p className="mt-2">
              Os planos são contratados por meio dos links de pagamento configurados pela {gymConfig.name}. Após a confirmação do pagamento, o acesso completo às modalidades contratadas é liberado conforme as regras do plano escolhido.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
              3. Agendamento e Cancelamento de Aulas
            </h2>
            <p className="mt-2">
              As aulas coletivas possuem limite máximo de alunos para garantir qualidade e segurança. Caso não possa comparecer, pedimos que cancele sua reserva pela Área do Aluno com antecedência para liberar a vaga.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
              4. Contato
            </h2>
            <p className="mt-2">
              Em caso de dúvidas sobre estes termos, entre em contato pelo e-mail{' '}
              <span className="text-[#FAFAFA]">{gymConfig.email}</span> ou pelo telefone{' '}
              <span className="text-[#FAFAFA]">{gymConfig.phoneDisplay}</span>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Termos;
