import React from 'react';
import { gymConfig } from '@/config/gymConfig';

export const InstructorsSection: React.FC = () => {
  return (
    <section id="professores" className="border-t border-[#27272A] bg-[#1E2025] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Nossa Equipe
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
            Professores que acompanham você de perto
          </h2>
          <p className="mt-2 text-base text-[#A1A1AA]">
            Profissionais registrados e prontos para orientar sua execução com segurança.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gymConfig.instructors.map((inst) => (
            <article
              key={inst.id}
              className="overflow-hidden rounded-2xl border border-[#27272A] bg-[#18181B]"
            >
              <div className="aspect-[4/4] w-full overflow-hidden bg-[#27272A]">
                <img
                  src={inst.photoUrl}
                  alt={inst.photoAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-[#FAFAFA]">
                  {inst.name}
                </h3>
                <p className="text-sm font-semibold text-[#FB923C]">
                  {inst.specialty}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  {inst.bio}
                </p>
                <p className="mt-3 text-xs font-medium text-[#71717A]">{inst.cref}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
