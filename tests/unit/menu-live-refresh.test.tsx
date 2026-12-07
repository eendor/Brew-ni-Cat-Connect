import { act, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mock = vi.hoisted(() => ({
  load: vi.fn(),
  removeChannel: vi.fn(),
  change: undefined as (() => void) | undefined,
}));

vi.mock("@/lib/menu/fetch-public-menu", () => ({ fetchPublicMenu: mock.load }));
vi.mock("@/lib/supabase/public-client", () => ({
  getPublicSupabaseClient: () => ({
    channel: () => ({
      on: (_event: string, match: { table: string }, callback: () => void) => {
        if (match.table === "items") mock.change = callback;
        return { subscribe: () => Object.freeze({}) };
      },
    }),
    removeChannel: mock.removeChannel,
  }),
}));

import { MenuCatalog } from "@/components/menu/menu-catalog";
import type { MenuCatalog as Catalog } from "@/types/menu";

describe("live menu availability", () => {
  it("re-reads the open customer menu on an items event and removes its channel", async () => {
    const before: Catalog = {
      categories: [
        {
          id: "drinks",
          name: "Drinks",
          items: [
            {
              id: "tea",
              name: "Fixture Tea",
              availability: "available",
              variants: [],
              flavors: [],
            },
          ],
        },
      ],
    };
    mock.load
      .mockResolvedValueOnce(before)
      .mockResolvedValue({ categories: [] });
    const { unmount } = render(
      <MenuCatalog loadRatings={async () => new Map()} />,
    );
    expect(
      (await screen.findAllByRole("heading", { name: "Fixture Tea" })).length,
    ).toBeGreaterThan(0);
    await waitFor(() => expect(mock.change).toBeTypeOf("function"));
    act(() => mock.change?.());
    await waitFor(
      () =>
        expect(
          screen.queryAllByRole("heading", { name: "Fixture Tea" }),
        ).toHaveLength(0),
      {
        timeout: 3_000,
      },
    );
    expect(mock.load).toHaveBeenCalledTimes(2);
    unmount();
    expect(mock.removeChannel).toHaveBeenCalledOnce();
  });
});
