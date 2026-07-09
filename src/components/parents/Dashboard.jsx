import NotificationsWidget from '../enfants/NotificationsWidget.jsx'
import StatsWidget from '../enfants/StatsWidget.jsx'
import TasksWidget from '../enfants/TasksWidget.jsx'

export default function Dashboard() {
  return (
    <section className="mx-auto max-w-6xl rounded-3xl bg-white p-6 shadow-xl shadow-slate-200 sm:p-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
            Vue d’ensemble
          </p>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        </div>
        <button
          type="button"
          className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          + Nouveau
        </button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-sm font-semibold text-slate-500">Utilisateurs</h2>
          <p className="mt-2 text-2xl font-bold text-slate-900">1 248 actifs</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-sm font-semibold text-slate-500">Revenus</h2>
          <p className="mt-2 text-2xl font-bold text-slate-900">24 500 €</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-sm font-semibold text-slate-500">Tâches</h2>
          <p className="mt-2 text-2xl font-bold text-slate-900">12 en attente</p>
        </article>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <NotificationsWidget />
        <StatsWidget />
        <TasksWidget />
      </div>
    </section>
  )
}