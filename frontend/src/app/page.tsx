import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100 sm:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <header className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            GrowthAgent
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            The foundation for AI-powered growth and agentic commerce.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            M1 establishes the platform boundary: a typed Next.js frontend,
            FastAPI backend, and pgvector-ready data layer for the milestones
            ahead.
          </p>
          <Button>Foundation ready</Button>
        </header>

        <Card className="max-w-2xl border-slate-800 bg-slate-900 text-slate-100">
          <CardHeader>
            <CardTitle>Milestone 1 · Platform foundation</CardTitle>
            <CardDescription className="text-slate-400">
              Placeholder landing page — product capabilities arrive in later
              milestones.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <span>✓ Next.js App Router + TypeScript</span>
            <span>✓ FastAPI health endpoints</span>
            <span>✓ SQLAlchemy async session setup</span>
            <span>✓ PostgreSQL + pgvector initialization</span>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
