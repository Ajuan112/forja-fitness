import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { ArrowLeft, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { ForjaLogo } from '@/components/ForjaLogo';
import { getFriendlyErrorMessage } from '@/utils/authErrors';

const recoverSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Informe seu e-mail.')
    .max(120, 'E-mail muito longo.')
    .email('Informe um endereço de e-mail válido.'),
});

const RecuperarSenha: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = recoverSchema.safeParse({ email });
    if (!parsed.success) {
      setErrorMsg(parsed.error.errors[0]?.message || 'Informe um e-mail válido.');
      return;
    }

    setSubmitting(true);
    const resetUrl = new URL('/redefinir-senha', window.location.origin).href;

    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
      redirectTo: resetUrl,
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(getFriendlyErrorMessage(error));
      return;
    }

    setSent(true);
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#18181B] px-4 py-12 text-[#FAFAFA] sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" aria-label="Voltar para a página inicial">
            <ForjaLogo />
          </Link>
          <h1 className="mt-6 font-heading text-2xl font-bold text-[#FAFAFA]">
            Recuperar senha
          </h1>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Informe seu e-mail para receber o link de redefinição.
          </p>
        </div>

        <div className="rounded-2xl border border-[#27272A] bg-[#1E2025] p-6 sm:p-8">
          {sent ? (
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-[#FAFAFA]">
                Link enviado!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                Se existir uma conta cadastrada com <strong className="text-white">{email}</strong>, você receberá um e-mail com instruções para criar uma nova senha.
              </p>
              <Link
                to="/login"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#F97316] px-5 py-3 text-sm font-bold text-white hover:bg-[#EA580C]"
              >
                Voltar para o login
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
                  <label htmlFor="email" className="block text-sm font-medium text-[#E4E4E7]">
                    E-mail cadastrado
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

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#EA580C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Mail className="h-5 w-5" />
                      Enviar link de recuperação
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecuperarSenha;
