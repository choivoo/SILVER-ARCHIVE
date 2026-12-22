import { z } from "zod";

/** 데이터 스키마 버전. 구조를 바꾸면 올리고 docs/CONTENT_GUIDE.md의 절차를 따른다. */
export const SCHEMA_VERSION = 1;

export const statusSchema = z.enum(["official", "verified", "community", "estimated", "unverified"]);
export type Status = z.infer<typeof statusSchema>;

export const sourceSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.url(),
  type: z.enum(["official", "press", "database", "community", "wiki"]),
  /** direct: 원문 열람 / excerpt: 검색 엔진 발췌로만 확인 */
  access: z.enum(["direct", "excerpt"]),
  checkedAt: z.iso.date(),
  gameVersion: z.string(),
});
export type Source = z.infer<typeof sourceSchema>;

export const evidenceSchema = z.object({
  status: statusSchema,
  sources: z.array(z.string()).min(1),
  checkedAt: z.iso.date(),
  gameVersion: z.string(),
  note: z.string().optional(),
});
export type Evidence = z.infer<typeof evidenceSchema>;

export const attributeSchema = z.enum(["ignis", "glacies", "fulmen", "gravitas", "radiatio", "alba", "ferrugo"]);
export type Attribute = z.infer<typeof attributeSchema>;
export const identitySchema = z.enum(["hero", "outlaw", "guardian", "saviour", "witness", "victim"]);
export type Identity = z.infer<typeof identitySchema>;
export const roleSchema = z.enum(["dps", "breaker", "support", "sustain"]);
export type Role = z.infer<typeof roleSchema>;
export const playstyleSchema = z.enum(["skill", "resonance", "universal"]);
export type Playstyle = z.infer<typeof playstyleSchema>;

export const skillSchema = z.object({
  slot: z.enum(["basic", "skill", "ultimate", "assault", "passive", "psyche"]),
  name: z.string().nullable(),
  description: z.string(),
  evidence: evidenceSchema,
});
export type Skill = z.infer<typeof skillSchema>;

export const recommendationSchema = z.object({ id: z.string(), reason: z.string() });

export const investmentTierSchema = z.enum(["f2p", "low", "mid", "high"]);
export type InvestmentTier = z.infer<typeof investmentTierSchema>;

export const materialSchema = z.object({ name: z.string(), amount: z.number().int().positive() });

export const characterSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  nameKo: z.string(),
  nameEn: z.string(),
  nameJa: z.string().nullable(),
  epithet: z.string().nullable(),
  aliases: z.array(z.string()),
  rarity: z.union([z.literal(4), z.literal(5)]),
  attribute: attributeSchema,
  identity: identitySchema.nullable(),
  role: roleSchema,
  playstyle: playstyleSchema,
  releaseVersion: z.string(),
  availability: z.enum(["playable", "upcoming"]),
  availableFrom: z.iso.date(),
  acquisition: z.string(),
  summary: z.string(),
  verdict: z.string(),
  stats: z
    .object({ level: z.literal(80), hp: z.number(), atk: z.number(), def: z.number(), evidence: evidenceSchema })
    .nullable(),
  skills: z.array(skillSchema),
  skillPriority: z.object({ order: z.array(z.string()), evidence: evidenceSchema }).nullable(),
  motives: z.object({
    best: z.array(recommendationSchema),
    budget: z.array(recommendationSchema),
    evidence: evidenceSchema,
  }),
  equipment: z.object({
    sets: z.array(recommendationSchema),
    epiphanies: z.array(z.string()),
    statPriority: z.array(z.string()),
    evidence: evidenceSchema,
  }),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  matchups: z.string().nullable(),
  investment: z.record(investmentTierSchema, z.string()),
  motiveDependency: z.enum(["low", "medium", "high", "unknown"]),
  difficulty: z.enum(["easy", "normal", "hard", "unknown"]),
  teammates: z.array(recommendationSchema),
  breakMaterials: z.object({ items: z.array(materialSchema), evidence: evidenceSchema }).nullable(),
  evidence: evidenceSchema,
});
export type Character = z.infer<typeof characterSchema>;

export const motiveSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  nameKo: z.string().nullable(),
  nameEn: z.string().nullable(),
  rarity: z.union([z.literal(3), z.literal(4), z.literal(5)]).nullable(),
  identity: identitySchema.nullable(),
  signatureOf: z.string().nullable(),
  recommendedFor: z.array(z.string()),
  baseStats: z.object({ atk: z.number(), hp: z.number() }).nullable(),
  effects: z.array(
    z.object({ label: z.string(), value: z.string(), rank: z.string().nullable(), evidence: evidenceSchema }),
  ),
  acquisition: z.string().nullable(),
  category: z.enum(["limited", "standard", "free", "unknown"]),
  availability: z.enum(["available", "upcoming"]),
  releaseVersion: z.string(),
  guide: z.object({ synergy: z.string(), efficiency: z.string(), pullAdvice: z.string(), assumptions: z.string() }).nullable(),
  evidence: evidenceSchema,
});
export type Motive = z.infer<typeof motiveSchema>;

export const equipmentSetSchema = z.object({
  id: z.string(),
  nameKo: z.string().nullable(),
  nameEn: z.string(),
  effect: z.string().nullable(),
  condition: z.string().nullable(),
  suits: z.string().nullable(),
  evidence: evidenceSchema,
});
export type EquipmentSet = z.infer<typeof equipmentSetSchema>;

export const bannerSchema = z.object({
  id: z.string(),
  nameKo: z.string(),
  type: z.enum(["limited-character", "limited-motive", "standard-character", "standard-motive", "beginner"]),
  featured: z.array(z.string()),
  featuredMotives: z.array(z.string()),
  rateUp4: z.array(z.string()),
  /** 서버 시간 기준 지역 시각(오프셋 없음). null = 상시 */
  startLocal: z.string().nullable(),
  endLocal: z.string().nullable(),
  certainty: z.enum(["announced", "unconfirmed", "speculative"]),
  officialUrl: z.url().nullable(),
  note: z.string().nullable(),
  evidence: evidenceSchema,
});
export type Banner = z.infer<typeof bannerSchema>;

export const actionSchema = z.enum(["basic", "charged", "skill", "ultimate", "assault", "parry", "execution", "switch", "wait"]);
export type Action = z.infer<typeof actionSchema>;

export const rotationStepSchema = z.object({
  characterId: z.string(),
  action: actionSchema,
  /** 초. null = 실측값 없음 */
  duration: z.number().min(0).max(120).nullable(),
  resourceCost: z.number().min(0).max(999).nullable(),
  resourceGain: z.number().min(0).max(999).nullable(),
  buffName: z.string().max(60).nullable(),
  buffDuration: z.number().min(0).max(300).nullable(),
  cooldown: z.number().min(0).max(300).nullable(),
  note: z.string().max(200),
});
export type RotationStep = z.infer<typeof rotationStepSchema>;

export const teamSchema = z.object({
  id: z.string(),
  nameKo: z.string(),
  members: z.array(z.string()).length(4),
  lead: z.string(),
  origin: z.enum(["in-game", "community"]),
  playstyle: playstyleSchema,
  freeToPlay: z.boolean(),
  difficulty: z.enum(["easy", "normal", "hard", "unknown"]),
  synergy: z.string(),
  requiredMotives: z.string(),
  alternatives: z.array(z.object({ slot: z.string(), use: z.string(), reason: z.string() })),
  rotationId: z.string().nullable(),
  evidence: evidenceSchema,
});
export type Team = z.infer<typeof teamSchema>;

export const rotationSchema = z.object({
  id: z.string(),
  nameKo: z.string(),
  characterId: z.string(),
  level: z.enum(["beginner", "advanced"]),
  steps: z.array(rotationStepSchema).min(1),
  tips: z.array(z.string()),
  recovery: z.string(),
  evidence: evidenceSchema,
});
export type Rotation = z.infer<typeof rotationSchema>;

export const enemySchema = z.object({
  id: z.string(),
  nameKo: z.string().nullable(),
  nameEn: z.string(),
  resistAttribute: attributeSchema.nullable(),
  stunGauge: z.string().nullable(),
  strategy: z.array(z.string()),
  evidence: evidenceSchema,
});
export type Enemy = z.infer<typeof enemySchema>;

export const districtSchema = z.object({
  id: z.string(),
  nameKo: z.string(),
  nameEn: z.string(),
  street: z.enum(["morgue", "four-crowns", "dayfair", "underground"]),
  /** 개념도 좌표. 게임 내 실제 좌표가 아니다. */
  schematic: z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number() }),
  note: z.string().nullable(),
  evidence: evidenceSchema,
});
export type District = z.infer<typeof districtSchema>;

export const poiSchema = z.object({
  id: z.string(),
  districtId: z.string(),
  category: z.enum(["safe", "puzzle", "chest", "collectible", "boss", "npc", "quest"]),
  title: z.string(),
  howTo: z.string(),
  code: z.string().nullable(),
  evidence: evidenceSchema,
});
export type Poi = z.infer<typeof poiSchema>;

export const tierEntrySchema = z.object({
  characterId: z.string(),
  tier: z.enum(["S", "A", "B", "hold"]),
  reason: z.string(),
  evidence: evidenceSchema,
});
export const tierListSchema = z.object({
  id: z.string(),
  nameKo: z.string(),
  description: z.string(),
  entries: z.array(tierEntrySchema),
});
export type TierList = z.infer<typeof tierListSchema>;

export const updateSchema = z.object({
  id: z.string(),
  date: z.iso.date(),
  version: z.string(),
  kind: z.enum(["game", "site"]),
  title: z.string(),
  items: z.array(z.string()),
  evidence: evidenceSchema,
});
export type Update = z.infer<typeof updateSchema>;
