import { NextRequest } from "next/server";
import { z } from "zod";
import { getPool } from "@/server/db";
import { getActor } from "@/server/auth";
import { getOrCreateGuest, setGuestCookie } from "@/server/auth/guest";
import { assertOrigin, assertRateLimit, config503, fail, json, HttpError } from "@/server/http";
import { createSwapJob, formatSwapJob, listSwaps } from "@/server/swaps/service";
import { featureState } from "@/server/env";

const swapRequestSchema = z.object({
  providerConsent: z.boolean().optional(),
  sourceAssetId: z.string().uuid(),
  targetAssetId: z.string().uuid(),
  requestKey: z.string().min(12).max(80).optional(),
});

export async function GET(request: NextRequest) {
  try {
    if (!featureState().database) return config503("Database");
    const actor = await getActor(request);
    const query = z.object({
      page: z.coerce.number().int().min(1).max(100000).default(1),
      pageSize: z.coerce.number().int().min(1).max(50).default(12),
      sort: z.enum(["newest", "oldest"]).default("newest"),
    }).parse(Object.fromEntries(request.nextUrl.searchParams));
    const swaps = await listSwaps(getPool(), actor, query.pageSize + 1, {
      offset: (query.page - 1) * query.pageSize, sort: query.sort,
    });
    return json({
      jobs: swaps.rows.slice(0, query.pageSize).map((swap: any) => formatSwapJob(swap)),
      page: query.page, pageSize: query.pageSize, hasNext: swaps.rows.length > query.pageSize,
    });
  } catch (error) {
    return fail(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!featureState().swapsEnabled) throw new HttpError(503, "Photo swaps are coming soon. Uploads are currently closed.", "swaps_disabled");
    if (!featureState().database) return config503("Database");
    assertOrigin(request);
    assertRateLimit(request, "swaps", 15, 60_000);
    const pool = getPool();
    let actor = await getActor(request);
    let guestCookie: { token: string; maxAge: number } | null = null;
    if (!actor.userId && !actor.guestId) {
      const guest = await getOrCreateGuest(request, pool);
      actor = { guestId: guest.id };
      guestCookie = { token: guest.token, maxAge: guest.maxAge };
    }
    const body = swapRequestSchema.parse(await request.json());
    if (!featureState().mockSwap && body.providerConsent !== true) throw new HttpError(400, "Confirm permission to send both photos to the face-swap processor.", "provider_consent_required");
    const job = await createSwapJob({
      client: pool,
      actor,
      sourceAssetId: body.sourceAssetId,
      providerConsent: body.providerConsent,
      targetAssetId: body.targetAssetId,
      requestKey: body.requestKey
    });
    const response = json({ job: formatSwapJob(job) }, 201);
    if (guestCookie) setGuestCookie(response, guestCookie.token, guestCookie.maxAge);
    return response;
  } catch (error) {
    return fail(error);
  }
}
