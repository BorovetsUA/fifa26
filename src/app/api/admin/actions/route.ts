import { createNotification, enterMatchResult, publishPlayoffBracket, reviewFunCandidate } from "@/lib/store";
import { requireAdminRequest } from "@/lib/admin-auth";
import { z } from "zod";

const actionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("enter_match_result"),
    matchId: z.number().int().positive(),
    homeScore: z.number().int().min(0).max(30),
    awayScore: z.number().int().min(0).max(30),
    adminUserId: z.number().int().positive().optional()
  }),
  z.object({
    action: z.literal("publish_playoff_bracket"),
    payload: z.unknown().optional(),
    adminUserId: z.number().int().positive().optional()
  }),
  z.object({
    action: z.literal("review_fun_candidate"),
    candidateId: z.number().int().positive(),
    status: z.enum(["approved", "rejected", "replaced", "hold", "published"]),
    reason: z.string().optional(),
    adminComment: z.string().optional(),
    adminUserId: z.number().int().positive().optional()
  }),
  z.object({
    action: z.literal("review_usd_candidate"),
    candidateId: z.number().int().positive(),
    status: z.enum(["approved", "rejected", "replaced", "hold", "published"]),
    reason: z.string().optional(),
    adminComment: z.string().optional(),
    adminUserId: z.number().int().positive().optional()
  }),
  z.object({
    action: z.literal("create_notification"),
    segment: z.string().min(1),
    templateKey: z.string().min(1),
    messages: z.object({
      RU: z.string().min(1),
      EN: z.string().min(1),
      ES: z.string().min(1),
      AR: z.string().min(1)
    }),
    adminUserId: z.number().int().positive().optional()
  })
]);

export async function POST(request: Request) {
  try {
    const admin = await requireAdminRequest(request);
    if (!admin) {
      return Response.json({ error: "Admin session required." }, { status: 401 });
    }

    const input = actionSchema.parse(await request.json());

    if (input.action === "enter_match_result") {
      return Response.json(await enterMatchResult({ ...input, adminUserId: admin.id }));
    }

    if (input.action === "publish_playoff_bracket") {
      return Response.json(await publishPlayoffBracket({ ...input, adminUserId: admin.id }));
    }

    if (input.action === "review_fun_candidate" || input.action === "review_usd_candidate") {
      return Response.json(await reviewFunCandidate({ ...input, adminUserId: admin.id }));
    }

    return Response.json(await createNotification({ ...input, adminUserId: admin.id }));
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Invalid admin action" }, { status: 400 });
  }
}
