# AI CEO Assistant

> **EN:** Synthesize executive briefings and decision memos | **VI:** Tổng hợp báo cáo và việc cần quyết định
> **Target Users / Đối tượng:** Business Owners / Chủ doanh nghiệp | **Group:** Priority #10 (AI Business Assistant) | **Categories:** `New Skills, Business`

Synthesize executive briefings and decision memos. Tổng hợp báo cáo và việc cần quyết định.

---

## When to Use / Khi nào sử dụng

- Cần tổng hợp nhiều báo cáo rời rạc (Sales, Marketing, Tài chính, Vận hành, Nhân sự) thành **Executive Daily/Weekly Briefing**.
- Đứng trước các lựa chọn chiến lược/vận hành cần lập **Decision Memo** (Bối cảnh, Phương án, Đánh đổi, Khuyến nghị, Người chịu trách nhiệm, Hạn chót).
- Muốn rà soát tiến độ **OKR/KPI theo trạng thái Red-Amber-Green (RAG)** và xác định nút thắt cần CEO can thiệp.
- Cần chuẩn bị tài liệu, agenda, câu hỏi phản biện cho cuộc họp **Board / Leadership Meeting**.
- Muốn chuyển hóa kết luận cuộc họp thành **Delegation & Follow-up Matrix** (ai làm gì, khi nào xong, tiêu chí nghiệm thu).

## Workflow / Quy trình thực hiện

1. **Lọc nhiễu & Phân loại Tín hiệu (Triage & Synthesis)**:
2. **Cập nhật Bảng Trạng thái OKR/KPI (RAG Status Tracker)**:
3. **Soạn thảo Decision Memo cho các điểm nghẽn**:
4. **Chuẩn bị Tài liệu Họp Lãnh đạo / HĐQT (Board & Leadership Prep)**:
5. **Chốt Ma trận Ủy quyền & Theo dõi (Delegation & Follow-up Matrix)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-ceo-assistant/SKILL.md](./skills/ai-ceo-assistant/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-ceo-assistant/references/templates.md](./skills/ai-ceo-assistant/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-ceo-assistant.git
```

### Antigravity (Plugin)
Copy `ai-ceo-assistant/` into your plugins directory / Chép thư mục `ai-ceo-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-ceo-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-ceo-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-ceo-assistant/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-ceo-assistant/SKILL.md` and bilingual templates in `skills/ai-ceo-assistant/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần tổng hợp nhiều báo cáo rời rạc (Sales, Marketing, Tài chính, Vận hành, Nhân sự) thành Executive Daily/Weekly Briefing"*
- *"Đứng trước các lựa chọn chiến lược/vận hành cần lập Decision Memo (Bối cảnh, Phương án, Đánh đổi, Khuyến nghị, Người chịu trách nhiệm, Hạn chót)"*
- *"Muốn rà soát tiến độ OKR/KPI theo trạng thái Red-Amber-Green (RAG) và xác định nút thắt cần CEO can thiệp"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
