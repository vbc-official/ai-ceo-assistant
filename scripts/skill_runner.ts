import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-ceo-assistant",
  "title": "AI CEO Assistant - Synthesize executive briefings and decision memos | Tổng hợp báo cáo và việc cần quyết định",
  "description": "Synthesize executive briefings and decision memos. Tổng hợp báo cáo và việc cần quyết định. Target: Business Owners / Chủ doanh nghiệp.",
  "prompts": [
    "Cần tổng hợp nhiều báo cáo rời rạc (Sales, Marketing, Tài chính, Vận hành, Nhân sự) thành Executive Daily/Weekly Briefing",
    "Đứng trước các lựa chọn chiến lược/vận hành cần lập Decision Memo (Bối cảnh, Phương án, Đánh đổi, Khuyến nghị, Người chịu trách nhiệm, Hạn chót)",
    "Muốn rà soát tiến độ OKR/KPI theo trạng thái Red-Amber-Green (RAG) và xác định nút thắt cần CEO can thiệp"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
