import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface ClassSchedule {
  id: string;
  modality: 'Musculação' | 'Funcional' | 'Spinning' | 'Yoga';
  day_of_week: number;
  day_label: string;
  start_time: string;
  end_time: string;
  instructor_name: string;
  capacity: number;
}

const DAYS = [
  { value: 1, short: 'Seg', full: 'Segunda' },
  { value: 2, short: 'Ter', full: 'Terça' },
  { value: 3, short: 'Qua', full: 'Quarta' },
  { value: 4, short: 'Qui', full: 'Quinta' },
  { value: 5, short: 'Sex', full: 'Sexta' },
  { value: 6, short: 'Sáb', full: 'Sábado' },
];

export const ScheduleSection: React.FC = () => {
  const { user } = useAuth();
  const [schedules, setSchedules] = useState<ClassSchedule[]>([]);
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchSchedules = async () => {
      const { data, error } = await supabase
        .from('class_schedules')
        .select('id, modality, day_of_week, day_label, start_time, end_time, instructor_name, capacity')
        .eq('is_active', true)
        .order('day_of_week', { ascending: true })
        .order('start_time', { ascending: true });

      if (!error && data) {
        setSchedules(data as ClassSchedule[]);
      }
      setLoading(false);
    };

    fetchSchedules();
  }, []);

  const dayClasses = schedules.filter((c) => c.day_of_week === selectedDay);

  return (
    <section id="horarios" className="border-t border-[#27272A] bg-[#1E2025] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
              Grade Semanal
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
              Horários das aulas
            </h2>
            <p className="mt-2 text-base text-[#A1A1AA]">
              Selecione o dia da semana para ver as turmas, professores e vagas por aula.
            </p>
          </div>

          <Link
            to={user ? '/aluno' : '/login'}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F97316] px-4 py-2.5 text-sm font-semibold text-[#FB923C] transition-colors hover:bg-[#F97316] hover:text-white"
          >
            <Calendar className="h-4 w-4" />
            Reservar vaga na Área do Aluno
          </Link>
        </div>

        {/* Seletor de dias — fácil de tocar no celular */}
        <div
          className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-6"
          role="tablist"
          aria-label="Dias da semana"
        >
          {DAYS.map((day) => {
            const active = selectedDay === day.value;
            return (
              <button
                key={day.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(day.value)}
                className={`rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#F97316] text-white'
                    : 'border border-[#27272A] bg-[#18181B] text-[#D4D4D8] hover:border-[#3F3F46] hover:text-white'
                }`}
              >
                <span className="sm:hidden">{day.short}</span>
                <span className="hidden sm:inline">{day.full}</span>
              </button>
            );
          })}
        </div>

        {/* Lista de aulas do dia selecionado */}
        <div className="mt-6">
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-36 animate-pulse rounded-2xl border border-[#27272A] bg-[#18181B]"
                />
              ))}
            </div>
          ) : dayClasses.length === 0 ? (
            <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-8 text-center text-[#A1A1AA]">
              Nenhuma aula coletiva cadastrada para este dia. A musculação funciona em horário livre.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dayClasses.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#18181B] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316]/15 px-2.5 py-1 text-xs font-bold text-[#FB923C]">
                        <Clock className="h-3.5 w-3.5" />
                        {item.start_time} – {item.end_time}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#A1A1AA]">
                        <Users className="h-3.5 w-3.5" />
                        {item.capacity} vagas
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold text-[#FAFAFA]">
                      {item.modality}
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      Prof. {item.instructor_name}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#27272A] pt-3">
                    <Link
                      to={user ? '/aluno' : '/login'}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB923C] transition-colors hover:text-[#F97316]"
                    >
                      Agendar esta aula
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
