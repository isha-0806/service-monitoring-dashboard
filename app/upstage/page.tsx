import Link from "next/link";
import { ARTIFACTS } from "../../lib/staticData";
import { Home, Box, Cloud, Users, Server } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <main className="mx-auto max-w-6xl p-8">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">upstage</h1>
          <nav className="flex gap-4 items-center">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-sky-400"
            >
              <Home className="h-4 w-4 text-sky-400" />
              Home
            </Link>
            <Link
              href="/artifacts"
              className="flex items-center gap-2 text-sm text-indigo-300"
            >
              <Box className="h-4 w-4 text-indigo-300" />
              Artifacts
            </Link>
          </nav>
        </header>

        <div className="grid gap-6 md:grid-cols-10 mt-16">
          <div className="col-span-6 space-y-6">
            <section className="rounded border bg-zinc-800 p-6 h-[200px]">
              <h2 className="mb-3 text-lg font-semibold">Overview</h2>

              <div className="grid grid-cols-1 gap-4 text-sm text-zinc-300 sm:grid-cols-3">
                <div className="flex items-center gap-4">
                  <div className="flex-none">
                    <Users className="h-6 w-6 text-emerald-300" />
                  </div>
                  <div>
                    <div className="text-xs">Tribes</div>
                    <div className="text-xl font-medium">28</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-none">
                    <Box className="h-6 w-6 text-amber-300" />
                  </div>
                  <div>
                    <div className="text-xs">Artifacts</div>
                    <div className="text-xl font-medium">570</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-none">
                    <Cloud className="h-6 w-6 text-cyan-300" />
                  </div>
                  <div>
                    <div className="text-xs">Deployments</div>
                    <div className="text-xl font-medium">953</div>
                  </div>
                </div>

                {/* additional dummy metrics */}
                <div className="flex items-center gap-4">
                  <div className="flex-none">
                    <Server className="h-6 w-6 text-violet-300" />
                  </div>
                  <div>
                    <div className="text-xs">Pipelines</div>
                    <div className="text-xl font-medium">112</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-none">
                    <Users className="h-6 w-6 text-rose-300" />
                  </div>
                  <div>
                    <div className="text-xs">Alerts</div>
                    <div className="text-xl font-medium">7</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-none">
                    <Box className="h-6 w-6 text-lime-300" />
                  </div>
                  <div>
                    <div className="text-xs">Environments</div>
                    <div className="text-xl font-medium">18</div>
                  </div>
                </div>
              </div>
            </section>

            <div className="rounded border bg-zinc-800 p-6 overflow-auto">
              <h3 className="mb-4 text-lg font-semibold">Watchlist</h3>

              <div className="grid gap-3 mt-8">
                {ARTIFACTS.slice(0, 4).map((a) => {
                  const last = a.releases?.[0];
                  const status = (a.current?.status || "")
                    .toString()
                    .toLowerCase();
                  const healthy =
                    status === "healthy" || status === "ok" || !a.current;
                  return (
                    <div
                      key={a.id}
                      className="flex items-center justify-between gap-4 rounded border border-zinc-700/60 bg-zinc-900 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 flex-none rounded bg-zinc-700/40 flex items-center justify-center">
                          <Server className="h-5 w-5 text-zinc-100" />
                        </div>
                        <div>
                          <div className="text-sm font-medium">{a.name}</div>
                          <div className="text-xs text-zinc-400">
                            {last
                              ? `${last.version} — ${last.createdAt}`
                              : "no releases"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-xs text-zinc-400">
                          {a.current?.region ?? a.current?.lastDeployed ?? "-"}
                        </div>
                        <div
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${healthy ? "bg-emerald-700/60 text-emerald-200" : "bg-rose-700/60 text-rose-200"}`}
                        >
                          <span
                            className={
                              healthy
                                ? "h-2 w-2 rounded-full bg-emerald-300 inline-block"
                                : "h-2 w-2 rounded-full bg-rose-300 inline-block"
                            }
                          />
                          {healthy ? "Healthy" : "Failed"}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="col-span-4 space-y-6">
            <div className="rounded border bg-zinc-800 p-6 h-[200px]">
              <h3 className="mb-4 text-lg font-semibold">Profile</h3>
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 flex-none rounded-full bg-zinc-700/40 flex items-center justify-center text-xl font-medium">
                  AB
                </div>
                <div>
                  <div className="text-sm font-medium">Ajay Birari</div>
                  <div className="text-xs text-zinc-400">
                    ajay.birari@rksv.in
                  </div>
                  <div className="mt-3 text-xs text-zinc-300">
                    <div>- MEMBERS in Marketplace</div>
                    <div>- MEMBERS in RMS Engineering</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded border bg-zinc-800 p-4 min-h-[220px] overflow-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">Getting started</h3>
                <div className="text-xs text-zinc-400">Docs</div>
              </div>

              <div className="mt-4 text-sm">
                <ul className="list-disc list-inside space-y-1 text-emerald-300">
                  <li>Create a new tribe</li>
                  <li>Create a new service (artifact)</li>
                  <li>Set up in a new environment</li>
                  <li>Spinning up workers</li>
                  <li>Manage configurations</li>
                  <li>Set up cron jobs</li>
                  <li>Modify an existing resource</li>
                  <li>Create a new release</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
