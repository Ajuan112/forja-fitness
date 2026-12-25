import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { KeyRound, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { ForjaLogo } from '@/components/ForjaLogo';
import { getFriendlyErrorMessage } from '@/utils/authErrors';

const resetSchema = z
  .object({
    password: z
      .string()
      .min(6, 'A nova senha deve ter pelo menos 6 caracteres.')
      .max(72, 'A senha deve ter no máximo 72 caracteres.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  });

const RedefinirSenha: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = resetSchema.safeParse({ password, confirmPassword });
    if (!parsed.success) {
      setErrorMsg(parsed.error.errors[0]?.message || 'Confira a nova senha.');
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({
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
            Definir nova senha
          </h1>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Escolha uma nova senha para acessar sua Área do Aluno.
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
              <label htmlFor="password" className="block text-sm font-medium text-[#E4E4E7]">
                Nova senha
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
                Confirmar nova senha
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
                placeholder="Repita a nova senha"
                className="mt-1.5 w-full rounded-xl border border-[#3F3F46] bg-[#18181B] px-4 py-3 text-base text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F97316] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#EA580C] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <KeyRound className="h-5 w-5" />
                  Salvar nova senha
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RedefinirSenha;
