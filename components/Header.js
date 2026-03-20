import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-slate-900" />
          <div>
            <div className="text-sm font-semibold tracking-tight text-slate-900">
              ClearCasa
            </div>
            <div className="text-xs text-slate-500">Aveiro property aggregator</div>
          </div>
        </div>

        <nav className="flex items-center gap-4 text-sm">
          <Link className="text-slate-700 hover:text-slate-900" href="/">
            Dashboard
          </Link>
          <a
            className="rounded-lg bg-slate-900 px-3 py-2 text-white hover:bg-slate-800"
            href="#"
          >
            Demo mode
          </a>
        </nav>
      </div>
    </header>
  );
}

