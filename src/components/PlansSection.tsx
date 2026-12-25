import React from 'react';
import { Check, ExternalLink, Star } from 'lucide-react';
import { gymConfig } from '@/config/gymConfig';

export const PlansSection: React.FC = () => {
  return (
    <section id="planos" className="border-t border-[#27272A] bg-[#18181B] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Planos
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
            Escolha o plano ideal para sua rotina
          </h2>
          <p className="mt-2 text-base text-[#A1A1AA]">
            Pagamento online rápido e seguro via Mercado Pago, sem taxa de matrícula.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {gymConfig.plans.map((plan) => {
            const isHighlighted = Boolean(plan.highlighted);
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  isHighlighted
                    ? 'border-2 border-[#F97316] bg-[#1E2025]'
                    : 'border border-[#27272A] bg-[#1E2025]'
                }`}
              >
                {isHighlighted && plan.badgeText && (
                  <div className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-[#F97316] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {plan.badgeText}
                  </div>
                )}

                <div>
                  <h3 className="font-heading text-xl font-bold text-[#FAFAFA]">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">{plan.subtitle}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-heading text-4xl font-extrabold tracking-tight text-[#FAFAFA]">
                      {plan.priceFormatted}
                    </span>
                    <span className="text-sm font-medium text-[#A1A1AA]">
                      {plan.periodLabel}
                    </span>
                  </div>

                  {plan.totalNote && (
                    <p className="mt-1.5 text-xs text-[#A1A1AA]">{plan.totalNote}</p>
                  )}

                  <ul className="mt-6 space-y-3 border-t border-[#27272A] pt-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#E4E4E7]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={plan.mercadoPagoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base font-bold transition-colors ${
                      isHighlighted
                        ? 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                        : 'border border-[#3F3F46] bg-[#27272A] text-[#FAFAFA] hover:border-[#F97316] hover:bg-[#F97316] hover:text-white'
                    }`}
                  >
                    Assinar {plan.name.replace('Plano ', '')}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <p className="mt-2 text-center text-xs text-[#71717A]">
                    Checkout seguro via Mercado Pago
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
