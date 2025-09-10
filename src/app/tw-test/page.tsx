export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-8 space-y-6">
      <h1 className="text-3xl font-bold">Tailwind is working ✅</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border p-4 shadow-sm">
          <p className="text-sm text-gray-500">Typography & spacing</p>
          <h2 className="mt-2 text-xl font-semibold">Hello Tailwind</h2>
          <p className="mt-1">This card uses Tailwind classes.</p>
          <button className="mt-3 inline-flex items-center rounded-lg bg-[var(--brand-accent)] px-4 py-2 text-white hover:opacity-90">Accent Button</button>
        </div>
        <div className="rounded-xl border p-4 shadow-sm bg-gradient-to-br from-slate-50 to-white">
          <p className="text-sm text-gray-500">Layout & utilities</p>
          <div className="mt-2 aspect-[3/2] overflow-hidden rounded-lg bg-slate-200/60"></div>
          <div className="mt-3 flex gap-2">
            <span className="h-6 w-6 rounded-full bg-slate-300" />
            <span className="h-6 w-6 rounded-full bg-slate-400" />
            <span className="h-6 w-6 rounded-full bg-slate-500" />
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-500">Visit <code>/tw-test</code> to confirm.</p>
    </main>
  )
}

