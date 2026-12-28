# typeprose

A typing practice app that uses real sentences from public domain books, with the punctuation left in, instead of random word lists.

## Features

- **Prose mode:** type passages from Project Gutenberg books, filtered by author, theme or difficulty
- **Word mode:** classic word sets, with optional punctuation and numbers
- **Timed mode:** 15, 30, 60 or 120 second runs
- **Custom text:** paste your own text and type it
- **Daily passage:** one shared passage a day, with a streak
- **Weak key drill:** practice the keys and letter pairs you miss most
- **Stats:** speed, raw speed, accuracy and consistency
- **Heatmap and replay:** see where you slowed down and watch your run again keystroke by keystroke
- **Library, stats page and leaderboard**
- **Command palette** for themes, modes, music and difficulty
- **Background music** while you type
- **Share cards** for finished runs
- **Accounts:** claim a profile with an email link, rename it or delete your data

## Stack

pnpm monorepo in TypeScript. Fastify API, React and Vite web app, Postgres with Drizzle.

## Run locally

You need Node.js 24, pnpm and Docker.

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm --filter api db:migrate
pnpm ingest
pnpm dev
```

The web app runs on `http://localhost:5173` and the API on `http://localhost:3001`.

Deploy notes are in `deploy/`. Music credits are in `apps/web/public/music/ATTRIBUTION.txt`.

## License

[MIT](LICENSE) for the code. The passages in `corpus/` come from public domain Project Gutenberg editions. The music keeps its Creative Commons licences, listed in `apps/web/public/music/ATTRIBUTION.txt`.
