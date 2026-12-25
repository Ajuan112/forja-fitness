import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  CreditCard,
  Loader2,
  LogOut,
  Plus,
  Trash2,
  Users,
  X,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { ForjaLogo } from '@/components/ForjaLogo';
import { getFriendlyErrorMessage } from '@/utils/authErrors';
import type { ClassSchedule } from '@/components/ScheduleSection';

interface StudentProfile {
  id: string;
  full_name: string;
  current_plan: string;
  plan_status: 'ativo' | 'pendente' | 'inativo';
}

interface BookingRow {
  id: string;
  schedule_id: string;
  booking_date: string;
  status: 'confirmado' | 'cancelado';
  class_schedules: ClassSchedule | null;
}

interface DateOption {
  iso: string;
  dayOfWeek: number; // 1 = Seg .. 6 = Sáb
  label: string;
}

// Gera os próximos 7 dias úteis de funcionamento (Segunda a Sábado)
function getUpcomingDates(): DateOption[] {
  const options: DateOption[] = [];
  const formatter = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
  });

  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  while (options.length < 7) {
    const jsDay = cursor.getDay(); // 0 = Dom, 1 = Seg .. 6 = Sáb
    if (jsDay >= 1 && jsDay <= 6) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, '0');
      const day = String(cursor.getDate()).padStart(2, '0');
      options.push({
        iso: `${year}-${month}-${day}`,
        dayOfWeek: jsDay,
        label: formatter.format(cursor).replace('.', ''),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return options;
}

function formatDateBr(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}

const MODALITIES: Array<'Todas' | 'Musculação' | 'Funcional' | 'Spinning' | 'Yoga'> = [
  'Todas',
  'Musculação',
  'Funcional',
  'Spinning',
  'Yoga',
];

const AlunoDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();

  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Estado do painel/modal de agendar nova aula
  const [bookingOpen, setBookingOpen] = useState(false);
  const dateOptions = useMemo(() => getUpcomingDates(), []);
  const [selectedDate, setSelectedDate] = useState<string>(() => dateOptions[0]?.iso || '');
  const [selectedModality, setSelectedModality] = useState<string>('Todas');
  const [schedules, setSchedules] = useState<ClassSchedule[]>([]);
  const [availabilityMap, setAvailabilityMap] = useState<Record<string, number>>({});
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Redireciona para login se não estiver autenticado
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', { replace: true });
    }
  }, [authLoading, user, navigate]);

  const loadStudentData = useCallback(async () => {
    if (!user) return;
    setLoadingData(true);

    const todayIso = new Date().toISOString().split('T')[0];

    const [profileRes, bookingsRes] = await Promise.all([
      supabase
        .from('profiles')
        .select('id, full_name, current_plan, plan_status')
        .eq('id', user.id)
        .maybeSingle(),
      supabase
        .from('bookings')
        .select(
          'id, schedule_id, booking_date, status, class_schedules(id, modality, day_of_week, day_label, start_time, end_time, instructor_name, capacity)'
        )
        .eq('user_id', user.id)
        .eq('status', 'confirmado')
        .gte('booking_date', todayIso)
        .order('booking_date', { ascending: true }),
    ]);

    if (profileRes.data) {
      setProfile(profileRes.data as StudentProfile);
    }
    if (bookingsRes.data) {
      setBookings(bookingsRes.data as unknown as BookingRow[]);
    }
    setLoadingData(false);
  }, [user]);

  useEffect(() => {
    if (user) {
      loadStudentData();
    }
  }, [user, loadStudentData]);

  // Carrega a grade e a disponibilidade real da data selecionada
  const loadDayAvailability = useCallback(async (isoDate: string) => {
    if (!isoDate) return;
    setLoadingSlots(true);

    const selectedOpt = dateOptions.find((d) => d.iso === isoDate);
    const dayOfWeek = selectedOpt?.dayOfWeek ?? 1;

    const [schedRes, availRes] = await Promise.all([
      supabase
        .from('class_schedules')
        .select('id, modality, day_of_week, day_label, start_time, end_time, instructor_name, capacity')
        .eq('is_active', true)
        .eq('day_of_week', dayOfWeek)
        .order('start_time', { ascending: true }),
      supabase.rpc('get_schedule_availability', { target_date: isoDate }),
    ]);

    if (schedRes.data) {
      setSchedules(schedRes.data as ClassSchedule[]);
    }
    if (availRes.data) {
      const map: Record<string, number> = {};
      for (const row of availRes.data as Array<{ schedule_id: string; booked_count: number }>) {
        map[row.schedule_id] = Number(row.booked_count);
      }
      setAvailabilityMap(map);
    }

    setLoadingSlots(false);
  }, [dateOptions]);

  useEffect(() => {
    if (bookingOpen && selectedDate) {
      loadDayAvailability(selectedDate);
    }
  }, [bookingOpen, selectedDate, loadDayAvailability]);

  const handleBookClass = async (scheduleId: string) => {
    setFeedback(null);
    setActionId(scheduleId);

    const { error } = await supabase.rpc('book_class', {
      p_schedule_id: scheduleId,
      p_booking_date: selectedDate,
    });

    setActionId(null);

    if (error) {
      setFeedback({
        type: 'error',
        message: getFriendlyErrorMessage(error),
      });
      await loadDayAvailability(selectedDate);
      return;
    }

    setFeedback({
      type: 'success',
      message: 'Aula agendada com sucesso!',
    });
    await Promise.all([loadStudentData(), loadDayAvailability(selectedDate)]);
  };

  const handleCancelBooking = async (bookingId: string) => {
    setFeedback(null);
    setActionId(bookingId);

    const { error } = await supabase
      .from('bookings')
      .update({ status: 'cancelado' })
      .eq('id', bookingId);

    setActionId(null);

    if (error) {
      setFeedback({
        type: 'error',
        message: getFriendlyErrorMessage(error),
      });
      return;
    }

    setFeedback({
      type: 'success',
      message: 'Agendamento cancelado e vaga liberada.',
    });
    await loadStudentData();
    if (bookingOpen && selectedDate) {
      await loadDayAvailability(selectedDate);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  if (authLoading || (!user && loadingData)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#18181B] text-[#FAFAFA]">
        <Loader2 className="h-8 w-8 animate-spin text-[#F97316]" />
      </div>
    );
  }

  const filteredSchedules =
    selectedModality === 'Todas'
      ? schedules
      : schedules.filter((s) => s.modality === selectedModality);

  const alreadyBookedIds = new Set(
    bookings
      .filter((b) => b.booking_date === selectedDate && b.status === 'confirmado')
      .map((b) => b.schedule_id)
  );

  const planBadge =
    profile?.plan_status === 'ativo'
      ? { text: 'Ativo', classes: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' }
      : profile?.plan_status === 'pendente'
      ? { text: 'Aguardando confirmação', classes: 'bg-amber-500/15 text-amber-300 border-amber-500/30' }
      : { text: 'Inativo', classes: 'bg-zinc-700/40 text-zinc-300 border-zinc-600' };

  return (
    <div className="min-h-screen bg-[#18181B] text-[#FAFAFA]">
      {/* Cabeçalho da Área do Aluno */}
      <header className="border-b border-[#27272A] bg-[#1E2025]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="Ir para o site da Forja Fitness">
            <ForjaLogo />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden items-center gap-1.5 text-sm text-[#A1A1AA] hover:text-[#FAFAFA] sm:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar ao site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-[#3F3F46] bg-[#18181B] px-3.5 py-2 text-sm font-semibold text-[#E4E4E7] transition-colors hover:border-[#F97316] hover:text-white"
            >
              <LogOut className="h-4 w-4 text-[#F97316]" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Boas-vindas e botão principal */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
              Área do Aluno
            </p>
            <h1 className="mt-1 font-heading text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
              Olá, {profile?.full_name || user?.user_metadata?.full_name || 'Aluno'}!
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              setFeedback(null);
              setBookingOpen((prev) => !prev);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#EA580C]"
          >
            {bookingOpen ? (
              <>
                <X className="h-5 w-5" />
                Fechar agendamento
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                Agendar nova aula
              </>
            )}
          </button>
        </div>

        {/* Mensagens de retorno */}
        {feedback && (
          <div
            role="status"
            className={`mt-6 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
              feedback.type === 'success'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                : 'border-red-500/40 bg-red-500/10 text-red-200'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Painel de Agendamento */}
        {bookingOpen && (
          <section className="mt-6 rounded-2xl border border-[#F97316]/50 bg-[#1E2025] p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#FAFAFA]">
                  Escolha sua aula
                </h2>
                <p className="text-sm text-[#A1A1AA]">
                  Selecione o dia e a modalidade para ver as vagas em tempo real.
                </p>
              </div>
            </div>

            {/* Filtro de Data */}
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                1. Escolha o dia
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {dateOptions.map((d) => {
                  const active = selectedDate === d.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setSelectedDate(d.iso)}
                      className={`rounded-xl px-3 py-2.5 text-xs font-semibold capitalize transition-colors sm:text-sm ${
                        active
                          ? 'bg-[#F97316] text-white'
                          : 'border border-[#27272A] bg-[#18181B] text-[#D4D4D8] hover:border-[#3F3F46]'
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtro de Modalidade */}
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                2. Filtrar modalidade
              </p>
              <div className="flex flex-wrap gap-2">
                {MODALITIES.map((mod) => {
                  const active = selectedModality === mod;
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => setSelectedModality(mod)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? 'bg-[#FAFAFA] text-[#18181B]'
                          : 'border border-[#27272A] bg-[#18181B] text-[#D4D4D8] hover:border-[#3F3F46]'
                      }`}
                    >
                      {mod}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lista de horários disponíveis */}
            <div className="mt-6">
              {loadingSlots ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className="h-6 w-6 animate-spin text-[#F97316]" />
                </div>
              ) : filteredSchedules.length === 0 ? (
                <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 text-center text-sm text-[#A1A1AA]">
                  Nenhuma aula encontrada para este filtro. Tente outro dia ou modalidade.
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {filteredSchedules.map((cls) => {
                    const bookedCount = availabilityMap[cls.id] ?? 0;
                    const spotsLeft = Math.max(0, cls.capacity - bookedCount);
                    const isFull = spotsLeft === 0;
                    const isAlreadyBooked = alreadyBookedIds.has(cls.id);
                    const isSubmitting = actionId === cls.id;

                    return (
                      <div
                        key={cls.id}
                        className="flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#18181B] p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FB923C]">
                              <Clock className="h-3.5 w-3.5" />
                              {cls.start_time} – {cls.end_time}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                isFull
                                  ? 'bg-red-500/15 text-red-300'
                                  : 'bg-emerald-500/15 text-emerald-300'
                              }`}
                            >
                              <Users className="h-3 w-3" />
                              {isFull ? 'Lotado' : `${spotsLeft} vagas livres`}
                            </span>
                          </div>

                          <h3 className="mt-2 font-heading text-lg font-bold text-[#FAFAFA]">
                            {cls.modality}
                          </h3>
                          <p className="text-xs text-[#A1A1AA]">
                            Prof. {cls.instructor_name}
                          </p>
                        </div>

                        <div className="mt-4">
                          {isAlreadyBooked ? (
                            <button
                              type="button"
                              disabled
                              className="w-full cursor-not-allowed rounded-xl border border-emerald-500/40 bg-emerald-500/10 py-2.5 text-sm font-semibold text-emerald-300"
                            >
                              Você já está agendado
                            </button>
                          ) : isFull ? (
                            <button
                              type="button"
                              disabled
                              className="w-full cursor-not-allowed rounded-xl border border-[#27272A] bg-[#27272A] py-2.5 text-sm font-semibold text-[#71717A]"
                            >
                              Lotado
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={isSubmitting}
                              onClick={() => handleBookClass(cls.id)}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#EA580C] disabled:opacity-60"
                            >
                              {isSubmitting ? (
                                <>
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                  Confirmando...
                                </>
                              ) : (
                                'Confirmar agendamento'
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Resumo do Plano e Próximas Aulas */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Card do Plano Atual */}
          <section className="rounded-2xl border border-[#27272A] bg-[#1E2025] p-6">
            <div className="flex items-center gap-2.5 text-[#F97316]">
              <CreditCard className="h-5 w-5" />
              <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
                Seu Plano Atual
              </h2>
            </div>

            {loadingData ? (
              <div className="mt-4 h-20 animate-pulse rounded-xl bg-[#27272A]" />
            ) : (
              <div className="mt-4">
                <p className="font-heading text-2xl font-extrabold text-[#FAFAFA]">
                  {profile?.current_plan || 'Sem plano ativo'}
                </p>
                <span
                  className={`mt-2 inline-block rounded-full border px-3 py-1 text-xs font-semibold ${planBadge.classes}`}
                >
                  {planBadge.text}
                </span>
                <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA]">
                  Deseja contratar ou renovar um plano? Confira os planos disponíveis no site.
                </p>
                <Link
                  to="/#planos"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-[#3F3F46] bg-[#18181B] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#F97316] hover:text-[#FB923C]"
                >
                  Ver planos e pagamento
                </Link>
              </div>
            )}
          </section>

          {/* Card de Próximas Aulas Agendadas */}
          <section className="rounded-2xl border border-[#27272A] bg-[#1E2025] p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-[#F97316]">
                <CalendarCheck className="h-5 w-5" />
                <h2 className="font-heading text-lg font-bold text-[#FAFAFA]">
                  Suas Próximas Aulas
                </h2>
              </div>
              <span className="rounded-full bg-[#27272A] px-3 py-1 text-xs font-semibold text-[#E4E4E7]">
                {bookings.length} {bookings.length === 1 ? 'agendada' : 'agendadas'}
              </span>
            </div>

            {loadingData ? (
              <div className="mt-4 space-y-3">
                <div className="h-16 animate-pulse rounded-xl bg-[#27272A]" />
                <div className="h-16 animate-pulse rounded-xl bg-[#27272A]" />
              </div>
            ) : bookings.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-[#3F3F46] bg-[#18181B] p-8 text-center">
                <p className="text-sm text-[#D4D4D8]">
                  Você ainda não tem aulas agendadas para os próximos dias.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#EA580C]"
                >
                  <Plus className="h-4 w-4" />
                  Agendar minha primeira aula
                </button>
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {bookings.map((b) => {
                  const sched = b.class_schedules;
                  const isCanceling = actionId === b.id;
                  return (
                    <li
                      key={b.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-[#27272A] bg-[#18181B] p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-lg bg-[#F97316]/15 px-2.5 py-1 text-xs font-bold text-[#FB923C]">
                            {formatDateBr(b.booking_date)}
                          </span>
                          <span className="text-xs font-medium text-[#D4D4D8]">
                            {sched?.day_label} • {sched?.start_time} – {sched?.end_time}
                          </span>
                        </div>
                        <p className="mt-2 font-heading text-base font-bold text-[#FAFAFA]">
                          {sched?.modality || 'Aula'}
                        </p>
                        <p className="text-xs text-[#A1A1AA]">
                          Prof. {sched?.instructor_name || 'Equipe Forja'}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isCanceling}
                        onClick={() => handleCancelBooking(b.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 disabled:opacity-60"
                      >
                        {isCanceling ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                        Cancelar
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default AlunoDashboard;
