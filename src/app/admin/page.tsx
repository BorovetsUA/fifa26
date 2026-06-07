import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminStats } from "@/lib/seed";
import { adminCookieName, readAdminSession } from "@/lib/admin-auth";

const modules = [
  "Dashboard",
  "Users",
  "Teams",
  "Matches",
  "Periods",
  "Draw Groups",
  "Playoff Bracket",
  "Predictions",
  "Leaderboards",
  "Invites",
  "USD Winners",
  "USD Eligibility",
  "Notifications",
  "Anti-fraud",
  "Languages / Texts",
  "Settings",
  "Admin Logs"
];

const operations = [
  ["Matches", "Редактирование матчей, дедлайнов, draw groups и статусов"],
  ["Results", "Ручной ввод результата и запуск пересчёта 5/3/0"],
  ["USD Review", "Pending Review, approve, reject, replace, hold, publish final prize list"],
  ["Notifications", "Сегменты, RU/EN/ES/AR шаблоны и Telegram рассылка"],
  ["Anti-fraud", "Флаги, статусы, исключение из USD eligibility"],
  ["Audit Logs", "Все админ-действия пишутся в журнал"]
];

export default async function AdminPage() {
  const token = (await cookies()).get(adminCookieName)?.value;
  const admin = await readAdminSession(token);
  if (!admin) redirect("/admin/login");

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h1 style={{ fontSize: 21, lineHeight: 1.2 }}>World Cup<br />USD Admin</h1>
        <p className="muted">{admin.role}</p>
        <p className="muted" style={{ fontSize: 12 }}>{admin.email}</p>
        <nav className="stack" style={{ marginTop: 20 }}>
          {modules.map((module, index) => (
            <a
              className={`ghost-button ${index === 0 ? "tab active" : ""}`}
              href={`/api/admin/${module.toLowerCase().replaceAll(" ", "-")}`}
              key={module}
              style={{ display: "flex", alignItems: "center", padding: "0 10px" }}
            >
              {module}
            </a>
          ))}
        </nav>
      </aside>
      <main className="admin-main">
        <div className="between">
          <div>
            <h1 style={{ margin: 0 }}>Dashboard</h1>
            <p className="muted">Операционный центр турнира, рейтингов, USD-призов и уведомлений.</p>
          </div>
          <span className="pill green">Vercel-ready</span>
        </div>

        <section className="admin-grid" style={{ marginTop: 18 }}>
          {adminStats.map(([label, value]) => (
            <div className="admin-card" key={label}>
              <div className="muted" style={{ fontSize: 12 }}>{label}</div>
              <strong style={{ display: "block", fontSize: 28, marginTop: 6 }}>{value}</strong>
            </div>
          ))}
        </section>

        <section className="panel" style={{ padding: 18, marginTop: 18 }}>
          <div className="between">
            <h2 style={{ margin: 0 }}>Admin Modules</h2>
            <span className="muted">Role-based access planned</span>
          </div>
          <table className="table" style={{ marginTop: 12 }}>
            <thead>
              <tr>
                <th>Раздел</th>
                <th>Назначение</th>
                <th>Логи</th>
              </tr>
            </thead>
            <tbody>
              {operations.map(([name, purpose]) => (
                <tr key={name}>
                  <td><b>{name}</b></td>
                  <td>{purpose}</td>
                  <td><span className="pill green">обязательно</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="panel" style={{ padding: 18, marginTop: 18 }}>
          <h2 style={{ marginTop: 0 }}>Player Privacy Guardrails</h2>
          <p className="muted">
            Публичные экраны не показывают прогнозы других игроков, fraud status, internal account type,
            admin notes, manual adjustments, rejected/replaced candidates и pending USD candidates.
          </p>
        </section>
      </main>
    </div>
  );
}
