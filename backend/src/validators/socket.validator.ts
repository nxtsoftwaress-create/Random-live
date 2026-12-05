import { z } from "zod";

export const matchModeSchema = z.enum(["video", "text"]);
export type MatchMode = z.infer<typeof matchModeSchema>;

export const roomIdSchema = z
  .string()
  .regex(/^room_[a-f0-9]{12}$/, "Invalid room id");

/** Optional matchmaking filters. Every field defaults to "any" so older
 *  clients (and guests who skip Preferences) keep working unchanged. */
export const genderSchema = z.enum(["any", "female", "male", "nonbinary"]);
export type Gender = z.infer<typeof genderSchema>;

const ageSchema = z.number().int().min(18).max(99);

export const queueJoinSchema = z.object({
  mode: matchModeSchema,
  language: z.string().min(2).max(12).default("en"),
  interests: z.array(z.string().min(1).max(24)).max(10).default([]),
  /** What the user says they are — used when the partner asked for a gender. */
  gender: genderSchema.default("any"),
  /** Who the user wants to meet. */
  matchGender: genderSchema.default("any"),
  /** Country the user is in / wants to meet people from. */
  country: z.string().min(2).max(3).default("any"),
  /** Topic the user wants to talk about. */
  topic: z.string().min(2).max(24).default("any"),
  /** Self-declared age; omitted when the user prefers not to share it. */
  age: ageSchema.nullish(),
  ageMin: ageSchema.default(18),
  ageMax: ageSchema.default(99),
}).refine((v) => v.ageMin <= v.ageMax, {
  message: "ageMin must not be greater than ageMax",
  path: ["ageMin"],
});

export const chatMessageSchema = z.object({
  roomId: roomIdSchema,
  body: z.string().min(1).max(1000), // hard cap; content rules applied in chat.service
});

export const mediaStateSchema = z.object({
  roomId: roomIdSchema,
  audioMuted: z.boolean(),
  videoMuted: z.boolean(),
});

export const signalingSchema = z.object({
  roomId: roomIdSchema,
  sdp: z.string().min(1).max(20_000), // SDP size cap
});

export const iceCandidateSchema = z.object({
  roomId: roomIdSchema,
  candidate: z.unknown().nullable(), // RTCIceCandidateInit | null (end-of-candidates)
});

export const roomIdOnlySchema = z.object({ roomId: roomIdSchema });

export type QueueJoinInput = z.infer<typeof queueJoinSchema>;
