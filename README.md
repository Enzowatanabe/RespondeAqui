# Você Prefere?! 🤔

Site divertido de perguntas difíceis e constrangedoras no estilo "você prefere".

- ~200 perguntas (modo zoeira + modo pesado)
- **5 perguntas do dia iguais para todos**: sorteadas de forma determinística pela data, então qualquer pessoa que abrir no mesmo dia vê exatamente as mesmas perguntas, na mesma ordem
- **Nickname** salvo pra sempre: o site reconhece o usuário e mostra o nome de quem votou em cada pergunta
- Placar com porcentagem **real e compartilhada** entre todos os usuários (via Supabase)
- Limite de **5 respostas por dia** por usuário, com tela de bloqueio e contador regressivo
- Confete, animações e visual colorido
- Criação de perguntas personalizadas (salvas localmente)

## Como rodar

Basta abrir o arquivo `index.html` no navegador. Tudo funciona localmente.

> Sem configurar a nuvem, a porcentagem conta **apenas os votos deste navegador**.
> Para ter a porcentagem **real de todos os usuários**, configure o Supabase abaixo.

## Ativando a porcentagem real (Supabase)

É gratuito e leva uns 5 minutos.

### 1. Crie um projeto

1. Acesse [supabase.com](https://supabase.com) e crie uma conta.
2. Clique em **New project**, dê um nome e uma senha de banco, e aguarde criar.

### 2. Crie a tabela e a função

No painel do projeto, vá em **SQL Editor** → **New query**, cole o código abaixo e clique em **Run**:

```sql
-- Tabela que guarda os votos de cada pergunta
create table if not exists poll_votes (
  question_key text primary key,
  votes_a integer not null default 0,
  votes_b integer not null default 0
);

-- Permite leitura pública (opcional, mas útil)
alter table poll_votes enable row level security;

create policy "leitura publica"
  on poll_votes for select
  using (true);

-- Função que incrementa um voto de forma atômica e devolve os totais
create or replace function increment_vote(qkey text, qside text)
returns table (votes_a integer, votes_b integer)
language plpgsql
security definer
as $$
begin
  insert into poll_votes (question_key, votes_a, votes_b)
  values (
    qkey,
    case when qside = 'a' then 1 else 0 end,
    case when qside = 'b' then 1 else 0 end
  )
  on conflict (question_key) do update
    set votes_a = poll_votes.votes_a + (case when qside = 'a' then 1 else 0 end),
        votes_b = poll_votes.votes_b + (case when qside = 'b' then 1 else 0 end);

  return query
    select poll_votes.votes_a, poll_votes.votes_b
    from poll_votes
    where poll_votes.question_key = qkey;
end;
$$;
```

### 2.1. Tabela dos nomes (nickname de quem votou)

Para mostrar o **nome das pessoas** que responderam cada pergunta, rode também este SQL
(no mesmo SQL Editor, em uma nova query):

```sql
-- Guarda cada voto individual com o apelido de quem votou
create table if not exists vote_names (
  id bigint generated always as identity primary key,
  question_key text not null,
  nickname text not null,
  side text not null check (side in ('a', 'b')),
  created_at timestamptz not null default now()
);

create index if not exists vote_names_qkey_idx on vote_names (question_key);

alter table vote_names enable row level security;

-- Qualquer um pode ler os nomes
create policy "leitura publica nomes"
  on vote_names for select
  using (true);

-- Qualquer um pode registrar o próprio voto
create policy "inserir nomes"
  on vote_names for insert
  with check (true);
```

> A porcentagem e a lista de nomes passam a ser calculadas a partir desta tabela
> `vote_names`. A tabela `poll_votes` continua existindo, mas não é mais obrigatória.

### 3. Pegue suas credenciais

No painel, vá em **Project Settings** (engrenagem) → **API** e copie:

- **Project URL** (algo como `https://abcdefgh.supabase.co`)
- A chave **anon public**

### 4. Cole no código

Abra o arquivo `script.js` e preencha no topo:

```js
const SUPABASE_URL = "https://abcdefgh.supabase.co"; // sua Project URL
const SUPABASE_ANON_KEY = "eyJhbGciOi..."; // sua chave anon public
```

Salve e recarregue a página. Pronto! Agora cada voto vai pra um banco compartilhado e a
porcentagem reflete **todos os usuários** que acessarem o site.

> Para outras pessoas votarem, o site precisa estar acessível pra elas (por exemplo,
> hospedado no GitHub Pages, Netlify, Vercel etc.). O Supabase já cuida do banco compartilhado.

## Observações

- O limite de 5 respostas/dia é controlado no navegador (`localStorage`), então é por
  dispositivo e pode ser burlado por usuários avançados. Para um limite à prova de
  trapaça, seria necessário login/autenticação.
- As perguntas personalizadas criadas pelo botão "➕ Criar pergunta" ficam salvas só no
  navegador de quem criou.

## Arquivos

- `index.html` — estrutura da página
- `styles.css` — visual e animações
- `script.js` — lógica do jogo, limite diário, contador e integração com a nuvem
