import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ArrowLeft, Loader2, LogIn } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { ForjaLogo } from '@/components/ForjaLogo';
import { getFriendlyErrorMessage } from '@/utils/authErrors';

const loginSchema = z.object({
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
});

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/aluno', { replace: true });
    }
  }, [authLoading, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrorMsg(parsed.error.errors[0]?.message || 'Confira os dados informados.');
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(getFriendlyErrorMessage(error));
      return;
    }

    navigate('/aluno', { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#18181B] px-4 py-12 text-[#FAFAFA] sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" aria-label="Voltar para a página inicial">
            <ForjaLogo />
          </Link>
          <h1 className="mt-6 font-heading text-2xl font-bold text-[#FAFAFA]">
            Entrar na Área do Aluno
          </h1>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Acesse seu plano e agende suas próximas aulas.
          </p>
        </div>

        <div className="rounded-2xl border border-[#27272A] bg-[#1E2025] p-6 sm:p-8">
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
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-[#E4E4E7]">
                  Senha
                </label>
                <Link
                  to="/recuperar-senha"
                  className="text-xs font-medium text-[#FB923C] hover:underline"
                >
                  Esqueci minha senha
                </Link>
              </div>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                minLength={6}
                maxLength={72}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sua senha"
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
                  Entrando...
                </>
              ) : (
                <>
                  <LogIn className="h-5 w-5" />
                  Entrar
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#A1A1AA]">
            Ainda não tem conta?{' '}
            <Link to="/cadastro" className="font-semibold text-[#FB923C] hover:underline">
              Criar cadastro gratuito
            </Link>
          </p>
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

export default Login;
