import Link from "next/link";
import { ARTIFACTS, type Artifact } from "../../lib/staticData";
import { Home } from "lucide-react";

export default function ArtifactsPage() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <main className="mx-auto max-w-6xl p-8">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Artifacts</h1>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-sky-400"
          >
            <Home className="h-4 w-4 text-sky-400" />
            Home
          </Link>
        </header>

        <div className="rounded border bg-zinc-800 p-4">
          <div className="mb-4 flex items-center justify-between">
            <input
              placeholder="Search"
              className="rounded bg-zinc-900/50 px-3 py-2 text-sm text-zinc-200"
            />
            <div className="text-sm text-zinc-400">Page 1 / 38</div>
          </div>

          <table className="w-full table-auto text-left text-sm">
            <thead className="text-zinc-400">
              <tr>
                <th className="px-3 py-2">Artifact ID</th>
                <th className="px-3 py-2">Kind</th>
                <th className="px-3 py-2">Template</th>
                <th className="px-3 py-2">Owner</th>
                <th className="px-3 py-2">Repository</th>
              </tr>
            </thead>
            <tbody>
              {ARTIFACTS.map((a: Artifact) => (
                <tr key={a.id} className="border-t border-zinc-700/60">
                  <td className="px-3 py-3">
                    <Link href={`/artifact/${a.id}`} className="text-blue-300">
                      {a.id}
                    </Link>
                  </td>
                  <td className="px-3 py-3">{a.kind}</td>
                  <td className="px-3 py-3">{a.template}</td>
                  <td className="px-3 py-3">{a.owner}</td>
                  <td className="px-3 py-3">{a.repository}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
