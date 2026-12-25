import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ArrowLeft, CheckCircle2, Loader2, UserPlus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { ForjaLogo } from '@/components/ForjaLogo';
import { getFriendlyErrorMessage } from '@/utils/authErrors';

const signupSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Informe seu nome completo.')
      .max(100, 'O nome deve ter no máximo 100 caracteres.'),
    email: z
      .string()
      .trim()
      .min(1, 'Informe seu e-mail.')
      .max(120, 'E-mail muito longo.')
      .email('Informe um endereço de e-mail válido.'),
    password: z
      .string()
      .min(6, 'A senha deve ter pelo menos 6 caracteres.')
      .max(72, 'A senha deve ter no máximo 72 caracteres.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  });

const Cadastro: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/aluno', { replace: true });
    }
  }, [authLoading, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = signupSchema.safeParse({
      fullName,
      email,
      password,
      confirmPassword,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.errors[0]?.message || 'Confira os dados informados.');
      return;
    }

    setSubmitting(true);
    const callbackUrl = new URL('/auth/callback', window.location.origin).href;

    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: callbackUrl,
        data: {
          full_name: parsed.data.fullName,
        },
      },
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(getFriendlyErrorMessage(error));
      return;
    }

    if (data.session) {
      navigate('/aluno', { replace: true });
    } else {
      setConfirmationSent(true);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#18181B] px-4 py-12 text-[#FAFAFA] sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" aria-label="Voltar para a página inicial">
            <ForjaLogo />
          </Link>
          <h1 className="mt-6 font-heading text-2xl font-bold text-[#FAFAFA]">
            Criar conta de aluno
          </h1>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Cadastre-se para gerenciar seu plano e reservar aulas.
          </p>
        </div>

        <div className="rounded-2xl border border-[#27272A] bg-[#1E2025] p-6 sm:p-8">
          {confirmationSent ? (
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-[#FAFAFA]">
                Confira seu e-mail
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                Enviamos um link de confirmação para <strong className="text-white">{email}</strong>. Clique no link para ativar sua conta e entrar na Área do Aluno.
              </p>
              <Link
                to="/login"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#F97316] px-5 py-3 text-sm font-bold text-white hover:bg-[#EA580C]"
              >
                Ir para o login
              </Link>
            </div>
          ) : (
            <>
              {errorMsg && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                >
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-[#E4E4E7]">
                    Nome completo
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Seu nome"
                    className="mt-1.5 w-full rounded-xl border border-[#3F3F46] bg-[#18181B] px-4 py-3 text-base text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#E4E4E7]">
                    E-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seuemail@exemplo.com"
                    className="mt-1.5 w-full rounded-xl border border-[#3F3F46] bg-[#18181B] px-4 py-3 text-base text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-[#E4E4E7]">
                    Senha
                  </label>
                  <input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    maxLength={72}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo de 6 caracteres"
                    className="mt-1.5 w-full rounded-xl border border-[#3F3F46] bg-[#18181B] px-4 py-3 text-base text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#E4E4E7]">
                    Confirmar senha
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    maxLength={72}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita a senha"
                    className="mt-1.5 w-full rounded-xl border border-[#3F3F46] bg-[#18181B] px-4 py-3 text-base text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#EA580C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Criando conta...
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-5 w-5" />
                      Criar conta
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-[#A1A1AA]">
                Já tem cadastro?{' '}
                <Link to="/login" className="font-semibold text-[#FB923C] hover:underline">
                  Fazer login
                </Link>
              </p>
            </>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o site
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cadastro;
