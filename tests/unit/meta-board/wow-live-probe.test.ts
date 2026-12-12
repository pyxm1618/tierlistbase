import { describe, expect, it, vi } from "vitest";

import { probeForeverLogs } from "../../../src/modules/meta-board/data/forever-logs-live-probe";

const fixtureCredential = "test-key";

const active = {
  id: 17,
  phase_number: 2,
  name: "Test phase",
  is_active: true,
  locations: [{ location: "Test dungeon" }],
};

describe("WoW live source discovery", () => {
  it("discovers active taxonomy without publishing", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ phases: [active] }));
    const result = await probeForeverLogs({ apiKey: fixtureCredential, fetcher });
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(result.phase).toEqual({ number: 2, name: "Test phase" });
    expect(result.locations).toEqual(["Test dungeon"]);
    expect(result.selectedLocation).toBeNull();
    expect(result.filters).toEqual({ difficulty: "all", bracket: "all", damageMode: "standard" });
    expect(result.samples).toEqual([]);
    expect(result.publicationEligible).toBe(false);
    expect(JSON.stringify(result)).not.toContain(fixtureCredential);
  });

  it("rejects ambiguous phases and locations not returned by the provider", async () => {
    const second = { ...active, id: 18, phase_number: 3 };
    const payload = Response.json({ phases: [active, second] });
    const ambiguous = vi.fn<typeof fetch>().mockResolvedValue(payload);
    const request = probeForeverLogs({ apiKey: fixtureCredential, fetcher: ambiguous });
    await expect(request).rejects.toThrow("exactly one active phase");
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ phases: [active] }));
    const location = "Other dungeon";
    const unknown = probeForeverLogs({ apiKey: fixtureCredential, fetcher, location });
    await expect(unknown).rejects.toThrow("absent from the active phase");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("does not expose a provider error body or proceed without credentials", async () => {
    const denied = new Response("sensitive provider response", { status: 401 });
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(denied);
    const request = probeForeverLogs({ apiKey: fixtureCredential, fetcher });
    await expect(request).rejects.toThrow("HTTP 401");
    await expect(probeForeverLogs({ apiKey: "", fetcher })).rejects.toThrow("API_KEY");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("returns source-attributed aggregate evidence without grades", async () => {
    const fetcher = vi.fn<typeof fetch>();
    fetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    for (const metric of ["avg_dps", "avg_hps", "avg_dtps"]) {
      fetcher.mockResolvedValueOnce(
        Response.json({
          success: true,
          phase: 2,
          phase_name: "Test phase",
          location: "Test dungeon",
          difficulty: "all",
          bracket: "all",
          damage_mode: "standard",
          metric,
          statistics: {
            Hunter: {
              specs: {
                "Beast Mastery": {
                  avg: 12,
                  median: 11,
                  min: 5,
                  max: 20,
                  total_parses: 25,
                  percentiles: {},
                },
              },
            },
          },
        }),
      );
    }
    const location = "Test dungeon";
    const result = await probeForeverLogs({ apiKey: fixtureCredential, location, fetcher });
    expect(fetcher).toHaveBeenCalledTimes(4);
    expect(result.selectedLocation).toBe("Test dungeon");
    expect(result.samples).toHaveLength(3);
    expect(result.samples[0]?.statistics[0]).toMatchObject({
      spec: "Hunter::Beast Mastery",
      median: 11,
      totalParses: 25,
      phaseName: "Test phase",
    });
    expect(result.publicationEligible).toBe(false);
  });

  it("rejects mismatched statistics rather than producing a candidate rank", async () => {
    const fetcher = vi.fn<typeof fetch>();
    fetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    fetcher.mockResolvedValueOnce(Response.json({ success: true, metric: "avg_dps", phase: 99 }));
    const location = "Test dungeon";
    const request = probeForeverLogs({ apiKey: fixtureCredential, fetcher, location });
    await expect(request).rejects.toThrow("context validation");
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
