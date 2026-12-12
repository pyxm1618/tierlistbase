import { describe, expect, it, vi } from "vitest";

import { probeForeverLogs } from "../../../src/modules/meta-board/data/forever-logs-live-probe";

const active = {
  id: 17,
  phase_number: 2,
  name: "Test phase",
  is_active: true,
  locations: [{ location: "Test dungeon" }],
};

describe("WoW live source discovery", () => {
  it("discovers active taxonomy without a publish path or automatic statistics requests", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ phases: [active] }));
    const result = await probeForeverLogs({ apiKey: "test-key", fetcher });
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(result.phase).toEqual({ number: 2, name: "Test phase" });
    expect(result.locations).toEqual(["Test dungeon"]);
    expect(result.samples).toEqual([]);
    expect(result.publicationEligible).toBe(false);
    expect(JSON.stringify(result)).not.toContain("test-key");
  });

  it("rejects ambiguous phases and locations not returned by the provider", async () => {
    const second = { ...active, id: 18, phase_number: 3 };
    const ambiguous = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ phases: [active, second] }));
    await expect(probeForeverLogs({ apiKey: "test-key", fetcher: ambiguous })).rejects.toThrow(
      "exactly one active phase",
    );
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ phases: [active] }));
    await expect(
      probeForeverLogs({ apiKey: "test-key", fetcher, location: "Other dungeon" }),
    ).rejects.toThrow("absent from the active phase");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("does not expose a provider error body or proceed without credentials", async () => {
    const denied = new Response("sensitive provider response", { status: 401 });
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(denied);
    await expect(probeForeverLogs({ apiKey: "test-key", fetcher })).rejects.toThrow("HTTP 401");
    await expect(probeForeverLogs({ apiKey: "", fetcher })).rejects.toThrow("API_KEY");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("rejects mismatched statistics rather than producing a candidate rank", async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ phases: [active] }))
      .mockResolvedValueOnce(Response.json({ success: true, metric: "avg_dps", phase: 99 }));
    await expect(
      probeForeverLogs({ apiKey: "test-key", fetcher, location: "Test dungeon" }),
    ).rejects.toThrow("context validation");
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
