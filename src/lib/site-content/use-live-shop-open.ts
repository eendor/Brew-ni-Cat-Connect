"use client";

import { useEffect, useState } from "react";

import { useShopFacts } from "@/context/shop-facts-context";
import { getPublicSupabaseClient } from "@/lib/supabase/public-client";

import { closureForToday, shopStatus } from "./open-now";
import type { ClosureContent, HoursContent, SiteContentRow } from "./types";
import { parseSection } from "./validate";

/** How often an open tab rereads the hours and the Closed today switch. */
export const LIVE_SHOP_REFRESH_MS = 15_000;

/**
 * Whether the shop is open right now, read in the browser from what the POS
 * saved (the weekly hours and the owner's Closed today switch), so the sign
 * follows the POS without a page reload. It starts from the server's copy and
 * rereads every 15 seconds while the tab is visible, and when the visitor
 * comes back to the tab. null until the browser has checked once.
 */
export function useLiveShopOpen(): boolean | null {
  const facts = useShopFacts();
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    let hours: HoursContent = facts.hours;
    let closure: ClosureContent = facts.closure;
    const evaluate = () => {
      if (active) setOpen(shopStatus(closure, hours).open);
    };
    const refresh = async () => {
      try {
        const { data, error } = await getPublicSupabaseClient()
          .from("site_content")
          .select("section, content, updated_at")
          .in("section", ["hours", "closure"])
          .returns<SiteContentRow[]>();
        if (!error && data) {
          const hoursRow = data.find((row) => row.section === "hours");
          const closureRow = data.find((row) => row.section === "closure");
          const liveHours = hoursRow
            ? parseSection("hours", hoursRow.content)
            : null;
          const liveClosure = closureRow
            ? parseSection("closure", closureRow.content)
            : null;
          if (liveHours) hours = liveHours;
          if (liveClosure) {
            closure = closureForToday(liveClosure, closureRow?.updated_at);
          }
        }
      } catch {
        // keep the last values we had
      }
      evaluate();
    };
    const refreshIfVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };

    evaluate();
    void refresh();
    const timer = window.setInterval(refreshIfVisible, LIVE_SHOP_REFRESH_MS);
    document.addEventListener("visibilitychange", refreshIfVisible);
    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshIfVisible);
    };
  }, [facts.hours, facts.closure]);

  return open;
}
