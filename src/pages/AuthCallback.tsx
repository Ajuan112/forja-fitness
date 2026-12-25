import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

// Rota de retorno para confirmação de e-mail e recuperação de senha do Supabase
const AuthCallback: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        navigate('/redefinir-senha', { replace: true });
      } else if (session) {
        navigate('/aluno', { replace: true });
      }
    });

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate('/aluno', { replace: true });
      }
    });

    const timeout = setTimeout(() => {
      navigate('/login', { replace: true });
    }, 4000);

    return () => {
      listener.subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#18181B] px-4 text-[#FAFAFA]">
      <Loader2 className="h-8 w-8 animate-spin text-[#F97316]" />
      <p className="mt-4 text-sm text-[#D4D4D8]">Validando seu acesso...</p>
    </div>
  );
};

export default AuthCallback;
