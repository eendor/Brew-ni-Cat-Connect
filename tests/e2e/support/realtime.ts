import type { Page } from "@playwright/test";

type Frame = [string | null, string | null, string, string, unknown];

/** The postgres_changes listeners a channel asked for, numbered as the server would. */
function bindings(payload: unknown): object[] {
  const asked = (payload as { config?: { postgres_changes?: unknown } } | null)
    ?.config?.postgres_changes;
  if (!Array.isArray(asked)) return [];
  return asked.map((binding: object, index) => ({ ...binding, id: index + 1 }));
}

/**
 * Answers Supabase Realtime in the browser. CI has no Supabase, and pages
 * that listen for live changes (the Menu page listens for sold-out edits)
 * would otherwise log a failed socket. Every join and heartbeat gets an "ok";
 * no change events are sent.
 */
export async function mockRealtime(page: Page) {
  await page.routeWebSocket(/\/realtime\/v1\/websocket/, (ws) => {
    ws.onMessage((raw) => {
      if (typeof raw !== "string") return;
      let frame: unknown;
      try {
        frame = JSON.parse(raw);
      } catch {
        return;
      }
      if (!Array.isArray(frame) || frame.length !== 5) return;
      const [joinRef, ref, topic, event, payload] = frame as Frame;
      if (ref === null) return;
      const response =
        event === "phx_join" ? { postgres_changes: bindings(payload) } : {};
      ws.send(
        JSON.stringify([
          joinRef,
          ref,
          topic,
          "phx_reply",
          { status: "ok", response },
        ]),
      );
    });
  });
}
