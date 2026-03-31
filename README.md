# snip

![Screenshot](screenshot.png)

URL shortener with analytics. Next.js 14 App Router, Prisma SQLite, NextAuth with GitHub OAuth. Dashboard shows all your links and click counts. Deploy on Vercel, works out of the box.

## Stack

- Next.js 14 (App Router)
- Prisma with SQLite
- NextAuth v4 (GitHub OAuth)
- Tailwind CSS

## Setup

```bash
git clone https://github.com/you/snip.git
cd snip
npm install
```

Copy `.env.example` to `.env.local` and fill in your values:

```
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="some-random-string"
NEXTAUTH_URL="http://localhost:3000"
GITHUB_CLIENT_ID="your-github-app-client-id"
GITHUB_CLIENT_SECRET="your-github-app-client-secret"
```

To get the GitHub OAuth credentials, go to Settings > Developer settings > OAuth Apps and create a new app. Set the callback URL to `http://localhost:3000/api/auth/callback/github`.

```bash
npx prisma db push
npm run dev
```

Open http://localhost:3000.

## Deploying

Works on Vercel. Swap SQLite for Postgres (Neon or Supabase) before deploying — SQLite doesn't persist on Vercel's filesystem. Update the `provider` in `prisma/schema.prisma` and the `DATABASE_URL` accordingly.

Set all env vars in your Vercel project settings, update `NEXTAUTH_URL` to your production domain, and update the GitHub OAuth callback URL to match.
