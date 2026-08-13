# AGENTS.md — Project Rules for Portfolio (Yellow Style / Dark Mode)

Đây là file quy tắc (rules) dành cho AI agent khi làm việc trong project này.
Agent phải tuân thủ toàn bộ các quy tắc bên dưới trong mọi tác vụ.

---

## 1. Tech Stack & Framework

- **Framework**: React 19 + TypeScript, build bằng Vite
- **Styling**: **Chỉ dùng TailwindCSS v4** — không được tự ý thêm Vanilla CSS thuần hay inline style nếu không có lý do đặc biệt
- **Animation**: Dùng thư viện `motion` (Framer Motion) đã có sẵn — không cài thêm thư viện animation khác
- **Icons**: Chỉ dùng `lucide-react` — không dùng FontAwesome hay các thư viện icon khác
- **Backend**: Express + TypeScript (`server.ts`) — không thay đổi cấu trúc server nếu user không yêu cầu
- **AI Integration**: Dùng `@google/genai` SDK — tuân thủ pattern đã có trong codebase

---

## 2. Phong Cách Thiết Kế (Design Rules)

### 2.1 Theme

Project hỗ trợ **2 theme**:

| Theme | Background | Text chính | Accent |
|-------|------------|------------|--------|
| **Light (default)** | Trắng / `gray-50` | `gray-900` | `yellow-500` |
| **Dark** | `gray-900` / `zinc-950` | `gray-100` | `yellow-400` |

- **Accent màu vàng** (`yellow-400` / `yellow-500`) là màu nhấn **bắt buộc** cho CẢ 2 theme — không tự ý đổi sang màu khác
- Khi viết class Tailwind, luôn cặp `dark:` variant cho dark mode song song với light mode
  - Ví dụ: `bg-white dark:bg-zinc-900`, `text-gray-900 dark:text-gray-100`
- **Không** hardcode màu chỉ cho 1 theme mà bỏ qua theme kia

### 2.2 Visual Style

- **Typography**: Giữ nguyên font đang dùng trong project, không tự ý thay font
- **Glassmorphism**: Ưu tiên dùng effect kính mờ (`backdrop-blur`, `bg-white/10 dark:bg-white/5`) cho các card và modal
- **Animations**: Mọi component mới đều nên có micro-animation khi hover / mount — dùng `motion` library
- **Responsive**: Tất cả component phải responsive từ mobile (`sm:`) → tablet (`md:`) → desktop (`lg:`)

---

## 3. Cấu Trúc File & Code

```
src/
├── components/     ← Mỗi component là 1 file .tsx riêng biệt
├── data/           ← Dữ liệu tĩnh (portfolioData.ts, v.v.)
├── lib/            ← Utility functions, hooks, helpers
├── types.ts        ← Tất cả TypeScript types/interfaces tập trung tại đây
├── App.tsx         ← Entry point chính, chỉ chứa layout + routing
├── index.css       ← Global styles (Tailwind directives)
└── main.tsx        ← Khởi tạo React app
```

### Quy tắc cụ thể:
- **Types/Interfaces**: Luôn khai báo trong `src/types.ts` — không định nghĩa type inline trong component
- **Data tĩnh**: Mọi dữ liệu cứng (text, danh sách, config) đều đặt trong `src/data/` — không hardcode trong JSX
- **Component**: Mỗi component phải có tên rõ ràng theo PascalCase, export default
- **Không** tạo file mới ngoài cấu trúc trên nếu không có lý do chính đáng

---

## 4. TypeScript Rules

- **Strict mode**: Luôn viết code với type-safety — không dùng `any` trừ trường hợp bất khả kháng
- **Props**: Mọi component đều phải có interface Props được khai báo rõ ràng
- **Không dùng** `@ts-ignore` hay `@ts-expect-error` trừ khi thực sự cần thiết và phải có comment giải thích lý do
- Chạy `npm run lint` (tức `tsc --noEmit`) để kiểm tra sau khi sửa code TypeScript

---

## 5. Component Guidelines

- **Không tạo component quá 300 dòng** — nếu quá dài, tách thành sub-components
- **Tên biến**: tiếng Anh, rõ nghĩa — không dùng `x`, `temp`, `foo`, v.v.
- **Comments**: Viết comment bằng **tiếng Việt** cho các logic phức tạp (phù hợp với owner của project)
- **Hooks**: Custom hooks đặt trong `src/lib/` với prefix `use` (ví dụ: `useScrollSpy.ts`)

---

## 6. Portfolio Data (`src/data/portfolioData.ts`)

- Đây là **nguồn dữ liệu trung tâm** của toàn bộ portfolio
- Khi user yêu cầu thêm/sửa thông tin (project, skills, experience), **chỉnh sửa file này** — không hardcode vào component
- Giữ nguyên cấu trúc data hiện có, chỉ thêm field mới khi thực sự cần
- Sau khi chỉnh sửa, kiểm tra lại `src/types.ts` để đảm bảo types vẫn khớp

---

## 7. Quy Trình Làm Việc

1. **Đọc trước khi viết**: Luôn đọc file hiện tại trước khi chỉnh sửa — không assume nội dung
2. **Thay đổi nhỏ**: Dùng `multi_replace_file_content` hoặc `replace_file_content` thay vì ghi đè toàn bộ file
3. **Kiểm tra build**: Sau khi thay đổi lớn, đề xuất user chạy `npm run dev` để test
4. **Không cài thêm package** mà không hỏi user trước
5. **Không xóa code cũ** mà không thông báo rõ lý do

---

## 8. AI Assistant Integration

- API key được quản lý qua `.env` file (xem `.env.example`)
- Logic AI nằm trong `server.ts` (backend) và `src/components/AiAssistantDrawer.tsx` (frontend)
- Khi chỉnh sửa AI flow, phải đảm bảo cả 2 phía (client + server) đồng bộ

---

## 9. Git & Version Control

- **Không** tự ý commit hay push code — đó là quyền của user
- Nếu user yêu cầu tạo commit message, viết theo format: `type(scope): mô tả ngắn gọn`
  - Ví dụ: `feat(hero): thêm animation cho typing effect`
  - Ví dụ: `fix(contact): sửa lỗi form validation`
- Types thường dùng: `feat`, `fix`, `refactor`, `style`, `chore`, `docs`

---

## 10. Ngôn Ngữ Giao Tiếp

- User giao tiếp bằng **tiếng Việt** — agent phải trả lời bằng **tiếng Việt**
- Code và tên biến viết bằng **tiếng Anh**
- Comment trong code viết bằng **tiếng Việt** để dễ đọc

---

> **Lưu ý**: File này có thể được cập nhật bất cứ lúc nào khi user thêm rule mới.
> Luôn đọc lại file này nếu không chắc về quy tắc áp dụng.
