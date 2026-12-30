import type { Response } from "express";
import { z } from "zod";
import type { AuthedRequest } from "../middleware/auth.js";
import { unauthorized } from "../utils/errors.js";
import { logger } from "../utils/logger.js";

const reportSchema = z
  .object({
    category: z.enum([
      "Harassment",
      "Spam",
      "Nudity / sexual content",
      "Hate speech",
      "Threats",
      "Scam",
      "Underage concern",
      "Other",
    ]),
    detail: z.string().max(500).optional(),
    roomId: z.string().min(1).max(128).nullable().optional(),
  })
  .strict();

/**
 * POST /api/v1/reports — in-call safety report.
 *
 * Reports are logged as structured server logs with the reporter id and the
 * session (room) reference so the maintainer can review them against the
 * session record. There is deliberately no claim of instant review: the site
 * is run by one person, and the UI copy says so.
 */
export async function postReport(req: AuthedRequest, res: Response): Promise<void> {
  if (!req.user) throw unauthorized();
  const data = reportSchema.parse(req.body);

  logger.warn(
    {
      event: "user_report",
      reporterId: req.user.id,
      category: data.category,
      detail: data.detail ?? "",
      roomId: data.roomId ?? null,
      reportedAt: new Date().toISOString(),
    },
    "user report submitted",
  );

  res.status(201).json({ ok: true });
}
