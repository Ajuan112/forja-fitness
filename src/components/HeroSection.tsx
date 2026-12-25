import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, CalendarCheck } from 'lucide-react';
import { gymConfig, getWhatsAppUrl } from '@/config/gymConfig';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#18181B]">
      {/* Fundo com foto de alta qualidade (celular/fallback) e vídeo leve no computador */}
      <div className="absolute inset-0">
        <img
          src={gymConfig.hero.fallbackImageUrl}
          alt={gymConfig.hero.fallbackImageAlt}
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
        <video
          className="hidden h-full w-full object-cover object-center motion-reduce:hidden md:block"
          autoPlay
          muted
          loop
          playsInline
          poster={gymConfig.hero.fallbackImageUrl}
          aria-hidden="true"
        >
          <source src={gymConfig.hero.desktopVideoUrl} type="video/mp4" />
        </video>
        {/* Camada escura sólida com transparência controlada para garantir leitura perfeita */}
        <div className="absolute inset-0 bg-[#18181B]/80" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#1E2025]/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FB923C]">
            {gymConfig.name} • {gymConfig.address.cityState.split(',')[0]}
          </span>

          <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-5xl lg:text-6xl">
            {gymConfig.hero.headline}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
            {gymConfig.hero.subheadline}
          </p>

          {/* Botões principais grandes e fáceis de tocar */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#planos"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-4 text-base font-bold text-white transition-colors hover:bg-[#EA580C]"
            >
              Ver planos
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#3F3F46] bg-[#1E2025]/95 px-6 py-4 text-base font-semibold text-[#FAFAFA] transition-colors hover:border-[#F97316] hover:text-[#FB923C]"
            >
              <CalendarCheck className="h-5 w-5 text-[#F97316]" />
              Agendar aula experimental
            </a>
          </div>

          <p className="mt-4 text-sm text-[#A1A1AA]">
            Já é aluno?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#FB923C] underline-offset-4 hover:underline"
            >
              Entre na Área do Aluno para reservar sua aula
            </Link>
            .
          </p>
        </div>

        {/* Horários de funcionamento visíveis logo na abertura */}
        <div className="mt-12 grid gap-3 rounded-2xl border border-[#27272A] bg-[#1E2025]/95 p-4 sm:grid-cols-3 sm:p-5">
          {gymConfig.openingHours.map((item) => (
            <div key={item.days} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#27272A] text-[#F97316]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#A1A1AA]">
                  {item.days}
                </p>
                <p className="text-sm font-bold text-[#FAFAFA] sm:text-base">
                  {item.hours}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
