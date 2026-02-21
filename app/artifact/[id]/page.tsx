"use client";
import Link from "next/link";
import { getArtifactById, type Endpoint } from "../../../lib/staticData";
import { useParams } from "next/navigation";

export default function ArtifactDetail() {
  const params = useParams<{ id: string }>();
  const artifact = getArtifactById(params.id);

  if (!artifact) {
    return (
      <div className="min-h-screen bg-zinc-900 text-white">
        <main className="mx-auto max-w-6xl p-8">
          <h1 className="text-2xl">Artifact not found</h1>
          <Link href="/artifacts" className="text-blue-300">
            Back to artifacts
          </Link>
        </main>
      </div>
    );
  }

  // determine status color classes
  const statusText = artifact.current?.status || "";
  const statusKey = String(statusText).toLowerCase();
  let statusClass = "status-badge status-neutral";
  if (statusKey === "healthy") statusClass = "status-badge status-healthy";
  else if (statusKey === "failed") statusClass = "status-badge status-failed";
  else if (statusKey === "degraded" || statusKey === "warning")
    statusClass = "status-badge status-warning";

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <main className="mx-auto max-w-6xl p-8">
        <header className="mb-4 flex items-start justify-between gap-6">
          <div>
            <nav className="text-sm text-zinc-400 mb-2">
              <Link
                href="/artifacts"
                className="text-zinc-400 hover:text-white"
              >
                Artifacts
              </Link>
              <span className="px-2">/</span>
              <span className="text-zinc-300">{artifact.id}</span>
            </nav>

            <h1 className="text-3xl font-semibold">{artifact.name}</h1>
            <div className="mt-2 text-sm text-zinc-400">
              {artifact.description || ""}
            </div>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="col-span-2 grid gap-4 md:grid-cols-2">
            <section className="rounded border bg-zinc-800 p-4">
              <h2 className="mb-2 text-md font-semibold">Endpoints</h2>
              <ul className="text-sm text-zinc-300 max-h-48 overflow-auto">
                {artifact.endpoints && artifact.endpoints.length > 0 ? (
                  artifact.endpoints.map((e: Endpoint) => (
                    <li
                      key={e.url}
                      className="mb-2 flex items-center justify-between border-b border-zinc-700/60 pb-2"
                    >
                      <div>
                        <div className="text-sm text-zinc-200">{e.url}</div>
                        <div className="text-xs text-zinc-400">{e.label}</div>
                      </div>
                      <div className="text-xs text-zinc-400">
                        {e.visibility || "private"}
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="text-zinc-400">No endpoints</li>
                )}
              </ul>
            </section>

            <section className="rounded border bg-zinc-800 p-4">
              <h2 className="mb-2 text-md font-semibold">Releases</h2>
              <div className="max-h-48 overflow-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-zinc-400">
                    <tr>
                      <th className="px-3 py-2">Version</th>
                      <th className="px-3 py-2">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {artifact.releases.map((r) => (
                      <tr
                        key={r.version}
                        className="border-t border-zinc-700/60"
                      >
                        <td className="px-3 py-2">{r.version}</td>
                        <td className="px-3 py-2">{r.createdAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="md:col-span-2 rounded border bg-zinc-800 p-4">
              <h2 className="mb-2 text-md font-semibold">Overrides</h2>
              <pre className="max-h-75 overflow-auto whitespace-pre-wrap bg-zinc-900 p-3 text-xs text-zinc-300 rounded">
                {artifact.overrides || "No overrides"}
              </pre>
            </section>
          </div>

          <aside className="rounded border bg-zinc-800 p-6">
            <h3 className="mb-3 text-lg font-semibold">Status</h3>
            <div className="mb-4 text-sm text-zinc-300 space-y-1">
              <div>Region: {artifact.current?.region || "-"}</div>
              <div>Version: {artifact.current?.version || "-"}</div>
              <div className="flex items-center gap-3">
                <div className="text-sm text-zinc-300">Status:</div>
                <div
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${statusKey === "healthy" ? "bg-emerald-700/60 text-emerald-200" : "bg-rose-700/60 text-rose-200"}`}
                >
                  <span
                    className={
                      statusKey === "healthy"
                        ? "h-2 w-2 rounded-full bg-emerald-300 inline-block"
                        : "h-2 w-2 rounded-full bg-rose-300 inline-block"
                    }
                  />
                  {statusKey === "healthy" ? "Healthy" : "Failed"}
                </div>
              </div>
              <div>Last deployed: {artifact.current?.lastDeployed || "-"}</div>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-medium text-zinc-300">Deployments</h4>
              <ul className="mt-2 text-sm text-zinc-300">
                {artifact.deployments && artifact.deployments.length > 0 ? (
                  artifact.deployments.map((d) => (
                    <li
                      key={`${d.module}-${d.environment}`}
                      className="py-2 border-b border-zinc-700/60 flex items-center justify-between"
                    >
                      <div>
                        <div className="text-sm">{d.module}</div>
                        <div className="text-xs text-zinc-400">
                          {d.environment}
                        </div>
                      </div>
                      <div>
                        <Link
                          href={`/artifact/${artifact.id}/deployment/${encodeURIComponent(
                            d.environment,
                          )}`}
                          className="rounded border px-2 py-1 text-xs text-blue-300"
                        >
                          View
                        </Link>
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="text-zinc-400">No deployments</li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-zinc-300">Tech stack</h4>
              <ul className="mt-2 text-sm text-zinc-300">
                {artifact.techStack?.map((t, i) => (
                  <li key={i} className="py-1">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
