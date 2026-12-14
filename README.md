# Youssef Ragheb Portfolio

## Owner dashboard

Open `/admin` to manage the portfolio. The dashboard can edit the home introduction, about story, education, skills, services, projects, certificates, and contact links. Changes are saved remotely and appear on the public portfolio; the current portfolio content remains available as a fallback until Supabase is connected.

Project and certificate images should be public image URLs. The built-in entries continue to use the image assets already in this repository.

## One-time Supabase setup

1. Create a Supabase project.
2. In **Project Settings → API**, copy the Project URL and the **publishable** key (or legacy anon/public key). Do not put a `service_role` key in this frontend.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env.example` to `.env.local` (or `.env`) without removing any existing environment variables. Add the same variables to your hosting provider's environment settings before deploying.
4. In Supabase **Authentication → Users**, create your private owner account. Disable public sign-ups in the Auth settings so visitors cannot register.
5. In Supabase **SQL Editor**, run [`supabase/portfolio-dashboard.sql`](./supabase/portfolio-dashboard.sql).
6. In **Authentication → Users**, copy your account UUID. In the SQL Editor, run:

   ```sql
   insert into public.portfolio_admins (user_id)
   values ('YOUR_AUTH_USER_UUID');
   ```

7. Restart the Vite development server, open `/admin`, and sign in with the owner account.

The database row-level security rules allow public visitors to read portfolio content but only accounts explicitly listed in `portfolio_admins` to change it. Do not add any other account to that table unless you want to grant it editing access.

## Local development

```sh
npm install
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```
