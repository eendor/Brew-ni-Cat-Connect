import { siteConfig } from "@/config/site";
import {
  daysLabel,
  formatRange,
  landmarkName,
  openRuns,
} from "@/lib/site-content/format";
import type {
  AddressContent,
  HoursContent,
  WeekDay,
} from "@/lib/site-content/types";
import { WEEK_DAYS } from "@/lib/site-content/types";

import type { VisitFacts } from "./scenes/visit";

/**
 * Text painted on the 3D sign and street model, from the saved hours and
 * address. The big line is the hours most days share; days with their own
 * hours go on the small line under it.
 */
export function visitFacts(
  hours: HoursContent,
  address: AddressContent,
): VisitFacts {
  const runs = openRuns(hours);
  const main = runs.reduce<(typeof runs)[number] | undefined>(
    (best, run) => (!best || run.days.length > best.days.length ? run : best),
    undefined,
  );
  const others = runs.filter((run) => run !== main);
  const style = others.length > 1 ? "short" : "long";

  return {
    hours: main ? formatRange(main.hours) : "",
    days: main ? daysLabel(main.days, "long") : "",
    others: others
      .map((run) => `${daysLabel(run.days, style)} ${formatRange(run.hours)}`)
      .join(" · "),
    closed: closedLine(hours),
    shopSign: siteConfig.shortName,
    neighborSign: landmarkName(address),
    street: address.street,
  };
}

/**
 * Days short enough for the sign: one day keeps its full name, three or more
 * days in a row become a range. "Wednesday", "Sat & Sun", "Mon–Thu & Sat".
 */
function signDays(days: readonly WeekDay[]) {
  if (days.length === 1) return daysLabel(days, "long");
  const items: string[] = [];
  let run: WeekDay[] = [];
  const close = () => {
    if (run.length >= 3) items.push(daysLabel(run, "short"));
    else items.push(...run.map((day) => daysLabel([day], "short")));
    run = [];
  };
  for (const day of days) {
    const last = run.at(-1);
    if (last && WEEK_DAYS.indexOf(day) !== WEEK_DAYS.indexOf(last) + 1) close();
    run.push(day);
  }
  close();
  return items.length > 1
    ? `${items.slice(0, -1).join(", ")} & ${items.at(-1)}`
    : (items[0] ?? "");
}

/**
 * The line under CLOSED. When the shop opens on fewer days than it closes,
 * it names the open days instead: "Except Wednesday" rather than six names
 * squeezed onto the board.
 */
function closedLine(hours: HoursContent) {
  const open = WEEK_DAYS.filter((day) => hours.days[day] !== null);
  const closed = WEEK_DAYS.filter((day) => hours.days[day] === null);
  if (open.length === 0 || closed.length === 0) return "";
  return open.length < closed.length
    ? `Except ${signDays(open)}`
    : `Every ${signDays(closed)}`;
}
