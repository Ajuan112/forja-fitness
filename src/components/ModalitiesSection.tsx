import React from 'react';
import { Clock, Signal } from 'lucide-react';
import { gymConfig } from '@/config/gymConfig';

export const ModalitiesSection: React.FC = () => {
  return (
    <section id="modalidades" className="border-t border-[#27272A] bg-[#18181B] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Modalidades
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
            Treinos completos para o seu objetivo
          </h2>
          <p className="mt-2 text-base text-[#A1A1AA]">
            Escolha entre musculação livre ou aulas coletivas com turmas organizadas e vagas limitadas.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gymConfig.modalities.map((mod) => (
            <article
              key={mod.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#27272A] bg-[#1E2025]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#27272A]">
                <img
                  src={mod.imageUrl}
                  alt={mod.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-xl font-bold text-[#FAFAFA]">
                  {mod.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#D4D4D8]">
                  {mod.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#27272A] pt-4 text-xs text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#27272A] px-2.5 py-1 font-medium text-[#E4E4E7]">
                    <Clock className="h-3.5 w-3.5 text-[#F97316]" />
                    {mod.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#27272A] px-2.5 py-1 font-medium text-[#E4E4E7]">
                    <Signal className="h-3.5 w-3.5 text-[#F97316]" />
                    {mod.level}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
