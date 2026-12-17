# Templates & Worked Example — AI CEO Assistant

Tài liệu này cung cấp các mẫu chuẩn điều hành (copy-ready) và 1 ví dụ thực tế bằng tiếng Việt cho skill **AI CEO Assistant**.

---

## Template 1: Executive Weekly Briefing & OKR RAG Tracker

```markdown
## EXECUTIVE BRIEFING — Tuần [Số] ([Ngày] – [Ngày])

### 1. Điểm sáng (Top Wins)
- [Win 1: Số liệu cụ thể + tác động]
- [Win 2: Số liệu cụ thể + tác động]

### 2. Cảnh báo nóng (Red Flags)
- 🔴 **[Tên vấn đề]**: [Tác động định lượng] → *Xem Decision Memo #1*
- 🟡 **[Tên vấn đề]**: [Rủi ro tiềm ẩn] → *Owner đang xử lý, check-in vào [Ngày]*

### 3. OKR / KPI RAG Status Tracker
| Mục tiêu / KPI | Kế hoạch | Thực tế | Trạng thái | Nguyên nhân & Hành động |
| :--- | :---: | :---: | :---: | :--- |
| [KPI 1] | | | 🟢 Green | Duy trì nhịp độ |
| [KPI 2] | | | 🟡 Amber | [Nguyên nhân ngắn + hành động] |
| [KPI 3] | | | 🔴 Red | [Nguyên nhân gốc + cần CEO duyệt] |
```

---

## Template 2: Decision Memo & Delegation Matrix

```markdown
## DECISION MEMO #[Số]: [Tiêu đề quyết định ngắn gọn]
- **Context (Bối cảnh)**: [Vấn đề là gì, dữ liệu liên quan, tại sao phải quyết ngay?]
- **Options (Các phương án)**:
  1. *Phương án A*: [Mô tả] — **Trade-offs**: [Chi phí / Rủi ro / Thời gian]
  2. *Phương án B*: [Mô tả] — **Trade-offs**: [Chi phí / Rủi ro / Thời gian]
- **Recommendation (Khuyến nghị)**: Chọn **Phương án [A/B]** vì [lý do cốt lõi].
- **Owner (DRI)**: [Tên / Chức danh] | **Decision Deadline**: [Ngày/Giờ]

## DELEGATION & FOLLOW-UP MATRIX
| Đầu việc | DRI (1 người) | Tiêu chí hoàn thành (DoD) | Deadline | Nhịp Check-in |
| :--- | :--- | :--- | :---: | :--- |
| [Việc 1] | [Tên] | [Kết quả đo được] | [Ngày] | [Hàng tuần/Ngày] |
```

---

## Ví dụ mẫu hoàn chỉnh (Worked Example): Tổng hợp Tuần 42 cho CEO Công ty Phân phối FMCG

- **Executive Briefing**:
  - *Wins*: Doanh thu kênh GT đạt 108% kế hoạch tuần (+420 triệu); Tỷ lệ giao hàng đúng hạn (OTIF) tăng từ 89% lên 94%.
  - *Red Flags*: 🔴 Kênh Thương mại điện tử (Shopee/TikTok) hụt 32% mục tiêu do hết hàng 2 SKU chủ lực và chi phí quảng cáo tăng vọt (ROAS giảm từ 4.2 xuống 2.6).
- **OKR/KPI RAG Tracker**:
  - Doanh thu tổng tháng: 4,2 tỷ / 5,0 tỷ (84% vào ngày 21) → 🟡 **Amber** (cần đẩy mạnh tuần cuối).
  - Tồn kho an toàn SKU chủ lực: 4 ngày (ngưỡng chuẩn 14 ngày) → 🔴 **Red** (nguy cơ đứt hàng).
  - Tỷ lệ thu hồi công nợ đúng hạn: 93% → 🟢 **Green**.
- **Decision Memo #1: Xử lý nguy cơ đứt hàng 2 SKU chủ lực kênh TMĐT**:
  - *Context*: Nhà máy chính giao chậm 10 ngày do thiếu bao bì; kênh TMĐT đang đốt ngân sách ads vào SKU sắp hết hàng.
  - *Options*:
    1. *Phương án A*: Điều chuyển 3.000 sản phẩm từ kho kênh GT miền Trung ra kho TMĐT + tạm giảm 50% ngân sách ads 2 SKU này. *Trade-offs*: Kênh GT miền Trung có thể hụt nhẹ 5% doanh số tuần tới, tốn 18 triệu phí vận chuyển hỏa tốc.
    2. *Phương án B*: Giữ nguyên kho GT, cho TMĐT bán pre-order giao sau 10 ngày. *Trade-offs*: Điểm uy tín shop giảm mạnh, tỷ lệ hủy đơn dự kiến > 25%.
  - *Recommendation*: Chọn **Phương án A** để bảo vệ xếp hạng gian hàng TMĐT và tránh lãng phí tiền ads.
  - *Owner*: Giám đốc Chuỗi cung ứng (Anh Minh) | *Deadline*: Chốt trước 16:00 hôm nay.
- **Board/Leadership Meeting Prep (3 câu hỏi phản biện cho CEO)**:
  1. "Tại sao hệ thống cảnh báo tồn kho 14 ngày không kích hoạt đặt bao bì sớm hơn — lỗ hổng nằm ở quy trình hay dữ liệu?"
  2. "Nếu điều chuyển 3.000 SP từ miền Trung, kịch bản bù đắp doanh số GT cuối tháng là gì?"
- **Delegation Matrix**:
  - *Điều chuyển kho & điều chỉnh ads*: Anh Minh (DRI) — Hoàn tất xuất kho trong 24h — Check-in 09:00 ngày mai.
  - *Làm việc với NCC bao bì mới dự phòng*: Chị Lan (Thu mua) — Có 2 báo giá dự phòng đạt chuẩn — Deadline Thứ 6 tuần này.
