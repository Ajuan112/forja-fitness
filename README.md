# Forja Fitness — Site e Área do Aluno

Site completo e Área do Aluno para a academia **Forja Fitness**, com venda de planos (links configuráveis do Mercado Pago), grade semanal de aulas e agendamento real com controle de vagas usando Supabase.

---

## 1. Como editar dados da academia (preços, WhatsApp, links de pagamento)

Todas as informações do site ficam centralizadas em um único arquivo:

`src/config/gymConfig.ts`

Nesse arquivo você pode editar facilmente:
- Nome, telefone, WhatsApp e Instagram
- Endereço e link do mapa incorporado
- Horários de funcionamento
- Preços, benefícios e links de checkout do **Mercado Pago** para cada plano
- Modalidades, professores e perguntas frequentes

---

## 2. Como configurar o Supabase (passo a passo)

1. Acesse [https://supabase.com](https://supabase.com) e crie uma conta gratuita.
2. Clique em **New Project**, escolha um nome (ex.: `forja-fitness`), defina uma senha forte para o banco e selecione a região mais próxima (ex.: `South America (São Paulo)`).
3. Aguarde a criação do projeto (leva cerca de 1 minuto).
4. No menu lateral esquerdo, vá em **Project Settings** (ícone de engrenagem) → **API**.
5. Copie:
   - **Project URL**
   - **anon / public key** *(nunca use a chave `service_role` no site)*
6. Na raiz do projeto, crie um arquivo chamado `.env` baseado no `.env.example`:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-publica-anon
```

7. No painel do Supabase, vá em **Authentication** → **URL Configuration**:
   - Em **Redirect URLs**, adicione o endereço do seu site com `/auth/callback` e `/redefinir-senha` (ex.: `https://seusite.com.br/auth/callback` e `https://seusite.com.br/redefinir-senha`).

---

## 3. Segurança aplicada

- As senhas são gerenciadas exclusivamente pelo **Supabase Auth** (nunca armazenadas no código do site).
- Todas as tabelas possuem **Row Level Security (RLS)** ativado: cada aluno vê e altera apenas os próprios agendamentos e perfil.
- A verificação de lotação das aulas é feita diretamente no banco de dados via função segura (`book_class`).
