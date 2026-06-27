# Vercel Deployment

## Required environment variables

- `DATABASE_URL`
- `GROQ_API_KEY`
- `AI_MODEL` optional, defaults to `llama-3.1-8b-instant`
- `ADMIN_KEY`

## Recommended stack

- Frontend: Vite static build
- API: Vercel Node function at `api/index.ts`
- Database: Neon Postgres
- AI provider: Groq

## Vercel setup

1. Import the repository into Vercel.
2. Keep the framework preset as `Vite`.
3. Add the environment variables above.
4. Deploy.

## Notes

- API requests under `/api/*` are rewritten to the Vercel serverless function.
- The frontend build output is served from `dist/public`.
- The app still supports `OPENAI_API_KEY` as a fallback provider, but Groq is the default recommended option.
