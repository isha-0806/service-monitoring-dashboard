"use client";
import Link from "next/link";
import { getArtifactById, type Artifact } from "../../../../../lib/staticData";
import { useParams } from "next/navigation";

export default function DeploymentDetail() {
  const params = useParams<{ id: string; env: string }>();
  const artifact = getArtifactById(params.id) as Artifact | null;

  if (!artifact) {
    return (
      <div className="min-h-screen bg-zinc-900 text-white">
        <main className="mx-auto max-w-4xl p-8">
          <h1 className="text-2xl">Deployment not found</h1>
          <Link href="/artifacts" className="text-blue-300">
            Back to artifacts
          </Link>
        </main>
      </div>
    );
  }

  const env = decodeURIComponent(params.env || "");

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <main className="mx-auto max-w-4xl p-8">
        <header className="mb-6">
          <nav className="text-sm text-zinc-400 mb-2">
            <Link href="/artifacts" className="text-zinc-400 hover:text-white">
              Artifacts
            </Link>
            <span className="px-2">/</span>
            <Link
              href={`/artifact/${artifact.id}`}
              className="text-zinc-400 hover:text-white"
            >
              {artifact.id}
            </Link>
            <span className="px-2">/</span>
            <span className="text-zinc-300">{env}</span>
          </nav>

          <h1 className="text-2xl font-semibold">
            Deployment: {artifact.id} — {env}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Mock deployment details for {artifact.name} in{" "}
            <strong>{env}</strong>.
          </p>
        </header>

        <section className="rounded border bg-zinc-800 p-6">
          <h2 className="mb-3 text-lg font-semibold">Deployment Overview</h2>
          <div className="grid grid-cols-2 gap-4 text-sm text-zinc-300">
            <div>
              <div className="text-xs">Region</div>
              <div className="text-base">
                {artifact.current?.region || "Mumbai"}
              </div>
            </div>
            <div>
              <div className="text-xs">Status</div>
              <div
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${artifact.current?.status === "healthy" ? "bg-emerald-700/60 text-emerald-200" : "bg-rose-700/60 text-rose-200"}`}
              >
                <span
                  className={
                    artifact.current?.status === "healthy"
                      ? "h-2 w-2 rounded-full bg-emerald-300 inline-block"
                      : "h-2 w-2 rounded-full bg-rose-300 inline-block"
                  }
                />
                {artifact.current?.status === "healthy" ? "Healthy" : "Failed"}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="mb-2 text-sm font-medium">Recent events</h3>
            <ul className="text-sm text-zinc-300">
              <li className="py-2 border-b border-zinc-700/60">
                Deployment started by CI — 3 days ago
              </li>
              <li className="py-2 border-b border-zinc-700/60">
                Smoke tests passed — 3 days ago
              </li>
              <li className="py-2">Rollout completed — 3 days ago</li>
            </ul>
          </div>
        </section>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/artifact/${artifact.id}`}
            className="rounded border px-4 py-2 text-sm text-zinc-200"
          >
            Back
          </Link>
        </div>
      </main>
    </div>
  );
}
