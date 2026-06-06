import fs from "node:fs";
import { fixtureSeeds, teamSeeds } from "../src/lib/fixture-data.ts";

const groups = "ABCDEFGHIJKL".split("");
const periodByGroup = Object.fromEntries(groups.map((group, index) => [group, Math.floor(index / 2) + 1]));
const teamByCode = Object.fromEntries(teamSeeds.map((team) => [team.fifaCode, team]));
const esc = (value) => String(value).replaceAll("'", "''");

function etToGmt1Sql(etDate, etTime) {
  const [hourRaw, minuteRaw] = etTime.split(":").map(Number);
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const base = new Date(`${etDate}T${String(hour).padStart(2, "0")}:${String(minuteRaw).padStart(2, "0")}:00-04:00`);
  if (hourRaw === 24) base.setUTCDate(base.getUTCDate() + 1);
  const gmt1 = new Date(base.getTime() + 60 * 60 * 1000);
  return `${gmt1.getUTCFullYear()}-${String(gmt1.getUTCMonth() + 1).padStart(2, "0")}-${String(gmt1.getUTCDate()).padStart(2, "0")} ${String(gmt1.getUTCHours()).padStart(2, "0")}:${String(gmt1.getUTCMinutes()).padStart(2, "0")}:00`;
}

function deadlineSql(gmt1Sql) {
  const date = new Date(`${gmt1Sql.replace(" ", "T")}+01:00`);
  date.setUTCDate(date.getUTCDate() - 1);
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")} 23:59:00`;
}

const sections = [];

sections.push(`INSERT INTO periods (id, code, name, stage, status) VALUES
  (1, 'A-B', 'Group A-B', 'group', 'active'),
  (2, 'C-D', 'Group C-D', 'group', 'draft'),
  (3, 'E-F', 'Group E-F', 'group', 'draft'),
  (4, 'G-H', 'Group G-H', 'group', 'draft'),
  (5, 'I-J', 'Group I-J', 'group', 'draft'),
  (6, 'K-L', 'Group K-L', 'group', 'draft'),
  (7, 'PLAYOFF', 'Playoff', 'playoff', 'draft')
ON CONFLICT DO NOTHING;`);

sections.push(`INSERT INTO draw_groups (id, parent_period_id, group_code, draw_name, stage, matches_count, qualification_percent, top_percent_for_draw, fun_reward_amount, winners_count, status) VALUES
  ${groups.map((group, index) => `(${index + 1}, ${periodByGroup[group]}, '${group}', 'Group ${group} Draw', 'group', 6, 70, 10, 10, 10, '${index < 2 ? "active" : "draft"}')`).join(",\n  ")}
ON CONFLICT DO NOTHING;`);

sections.push(`INSERT INTO teams (id, name_ru, name_en, name_es, name_ar, short_name, fifa_code, country_iso2, flag_emoji, group_code) VALUES
  ${teamSeeds.map((team) => `(${team.id}, '${esc(team.nameRu)}', '${esc(team.nameEn)}', '${esc(team.nameEs)}', '${esc(team.nameAr)}', '${team.fifaCode}', '${team.fifaCode}', '${team.countryIso2}', '${esc(team.flagEmoji)}', '${team.groupCode}')`).join(",\n  ")}
ON CONFLICT DO NOTHING;`);

sections.push(`-- Group-stage match times are stored as fixed GMT+1 timestamps. Source fixture times were ET.
INSERT INTO matches (id, match_number, period_id, draw_group_id, stage, group_code, team_home_id, team_away_id, match_datetime, match_datetime_gmt1, prediction_deadline, venue, local_kickoff_label, status) VALUES
  ${fixtureSeeds.slice().sort((a, b) => a.matchNumber - b.matchNumber).map((fixture, index) => {
    const dateTime = etToGmt1Sql(fixture.etDate, fixture.etTime);
    return `(${index + 1}, ${fixture.matchNumber}, ${periodByGroup[fixture.groupCode]}, ${groups.indexOf(fixture.groupCode) + 1}, 'group', '${fixture.groupCode}', ${teamByCode[fixture.homeCode].id}, ${teamByCode[fixture.awayCode].id}, '${dateTime}', '${dateTime.replace(" ", "T")}+01:00', '${deadlineSql(dateTime)}', '${esc(fixture.venue)}', '${esc(`${fixture.etDate} ${fixture.etTime} ET - ${fixture.tv}`)}', 'upcoming')`;
  }).join(",\n  ")}
ON CONFLICT DO NOTHING;`);

sections.push(`INSERT INTO playoff_bracket (id, status, payload) VALUES
  (1, 'draft', '{}'::jsonb)
ON CONFLICT DO NOTHING;`);

sections.push(`INSERT INTO translations (key, ru, en, es, ar) VALUES
  ('prediction_not_confirmed', 'Вы выбрали счёт, но не зафиксировали прогноз. Нажмите «Зафиксировать прогноз», чтобы он участвовал в рейтинге.', 'You selected a score but did not confirm the prediction. Tap “Confirm prediction” so it counts in the leaderboard.', 'Has elegido un marcador, pero no has confirmado el pronóstico. Pulsa “Confirmar pronóstico” para que cuente en la clasificación.', 'لقد اخترت النتيجة ولكنك لم تؤكد التوقع. اضغط على "تأكيد التوقع" ليتم احتسابه في الترتيب.'),
  ('prediction_confirmed', 'Прогноз зафиксирован. Его можно изменить до закрытия приёма прогнозов.', 'Prediction confirmed. You can edit it until prediction entry closes.', 'Pronóstico confirmado. Puedes editarlo hasta que se cierre la recepción de pronósticos.', 'تم تأكيد التوقع. يمكنك تعديله حتى إغلاق استقبال التوقعات.'),
  ('predictions_closed', 'Приём прогнозов на этот матч закрыт.', 'Prediction entry for this match is closed.', 'La recepción de pronósticos para este partido está cerrada.', 'تم إغلاق استقبال التوقعات لهذه المباراة.'),
  ('private_predictions', 'Прогнозы других игроков не отображаются публично.', 'Other players’ predictions are not displayed publicly.', 'Los pronósticos de otros jugadores no se muestran públicamente.', 'لا يتم عرض توقعات اللاعبين الآخرين علناً.')
ON CONFLICT (key) DO NOTHING;`);

sections.push(`-- Replace the password hash before production. This row is intentionally inactive until updated.
INSERT INTO admin_users (id, email, password_hash, role, active) VALUES
  (1, 'admin@example.com', '$2b$12$replace-this-hash-before-production', 'super_admin', FALSE)
ON CONFLICT DO NOTHING;`);

fs.writeFileSync("drizzle/0002_seed_core.sql", `${sections.join("\n\n")}\n`, "utf8");
console.log(`Generated 0002_seed_core.sql with ${teamSeeds.length} teams and ${fixtureSeeds.length} fixtures.`);
