import React from 'react';
import { MapPin, MessageCircle, Instagram, Clock } from 'lucide-react';
import { gymConfig, getWhatsAppUrl } from '@/config/gymConfig';

export const ContactSection: React.FC = () => {
  return (
    <section id="contato" className="border-t border-[#27272A] bg-[#1E2025] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
              Contato e Localização
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
              Venha conhecer a {gymConfig.name}
            </h2>
            <p className="mt-2 text-base text-[#A1A1AA]">
              Tire suas dúvidas pelo WhatsApp ou faça uma visita para conhecer nossa estrutura.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#27272A] text-[#F97316]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#FAFAFA]">Endereço</h3>
                  <p className="mt-0.5 text-sm text-[#D4D4D8]">
                    {gymConfig.address.street}
                  </p>
                  <p className="text-sm text-[#D4D4D8]">{gymConfig.address.cityState}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{gymConfig.address.reference}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#27272A] text-[#F97316]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#FAFAFA]">Horário de Funcionamento</h3>
                  <ul className="mt-1 space-y-1 text-sm text-[#D4D4D8]">
                    {gymConfig.openingHours.map((item) => (
                      <li key={item.days}>
                        <span className="font-medium text-[#FAFAFA]">{item.days}:</span>{' '}
                        {item.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={getWhatsAppUrl('Olá! Gostaria de falar com a equipe da Forja Fitness.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#EA580C]"
              >
                <MessageCircle className="h-5 w-5" />
                Chamar no WhatsApp
              </a>

              <a
                href={gymConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#3F3F46] bg-[#18181B] px-5 py-3.5 text-base font-semibold text-[#FAFAFA] transition-colors hover:border-[#F97316] hover:text-[#FB923C]"
              >
                <Instagram className="h-5 w-5 text-[#F97316]" />
                {gymConfig.instagramHandle}
              </a>
            </div>
          </div>

          {/* Mapa incorporado */}
          <div className="overflow-hidden rounded-2xl border border-[#27272A] bg-[#18181B]">
            <iframe
              title={`Mapa da localização da ${gymConfig.name}`}
              src={gymConfig.address.googleMapsEmbedUrl}
              className="h-80 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
