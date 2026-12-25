// Traduz erros de autenticação e agendamento para mensagens amigáveis em português,
// sem expor detalhes técnicos ou códigos internos para o aluno.
export function getFriendlyErrorMessage(error: unknown): string {
  const raw =
    typeof error === 'string'
      ? error
      : error && typeof error === 'object' && 'message' in error
      ? String((error as { message: unknown }).message)
      : '';

  const msg = raw.toLowerCase();

  // Erros específicos do agendamento (RPC book_class)
  if (msg.includes('lotado')) {
    return 'Esta aula acabou de lotar. Escolha outro horário disponível.';
  }
  if (msg.includes('ja_agendado')) {
    return 'Você já está agendado para esta aula nesta data.';
  }
  if (msg.includes('data_passada')) {
    return 'Não é possível agendar aulas em datas que já passaram.';
  }
  if (msg.includes('aula_nao_encontrada')) {
    return 'Esta aula não está mais disponível na grade.';
  }

  // Erros comuns de autenticação do Supabase
  if (msg.includes('invalid login credentials')) {
    return 'E-mail ou senha incorretos. Confira seus dados e tente novamente.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Confirme seu e-mail pelo link enviado para sua caixa de entrada antes de entrar.';
  }
  if (msg.includes('user already registered') || msg.includes('already been registered')) {
    return 'Este e-mail já está cadastrado. Faça login ou recupere sua senha.';
  }
  if (msg.includes('password should be at least')) {
    return 'A senha deve ter pelo menos 6 caracteres.';
  }
  if (msg.includes('unable to validate email address') || msg.includes('invalid email')) {
    return 'Informe um endereço de e-mail válido.';
  }
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.';
  }
  if (msg.includes('network') || msg.includes('failed to fetch')) {
    return 'Sem conexão no momento. Verifique sua internet e tente novamente.';
  }

  return 'Não foi possível concluir a solicitação. Tente novamente em instantes.';
}
