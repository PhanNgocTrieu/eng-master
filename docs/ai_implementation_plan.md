# Phase 5: AI Integration Plan

## Overview
Tích hợp AI để người dùng luyện hội thoại tiếng Anh theo các chủ đề.

---

## User Review Required

> [!IMPORTANT]
> **Cần chọn AI Provider:**
> - **Option A**: Google Gemini API (miễn phí tier có sẵn)
> - **Option B**: OpenAI API (cần credit card)
>
> Bạn muốn sử dụng provider nào?

---

## Proposed Changes

### 1. Environment Variables
```env
# Option A: Gemini
GOOGLE_GEMINI_API_KEY=your-api-key

# Option B: OpenAI
OPENAI_API_KEY=your-api-key
```

---

### 2. API Route for Chat

#### [NEW] `src/app/api/chat/route.ts`
- POST endpoint để gửi message và nhận response từ AI
- System prompt để AI đóng vai giáo viên tiếng Anh
- Context về topic đang luyện tập

---

### 3. Chat Components

#### [NEW] `src/components/chat/ChatWindow.tsx`
- Hiển thị lịch sử tin nhắn
- Input để gửi message
- Indicator khi AI đang typing

#### [NEW] `src/components/chat/ChatMessage.tsx`
- Hiển thị từng tin nhắn (user/AI)
- Format text với highlights cho corrections

#### [NEW] `src/components/chat/VoiceRecorder.tsx` (Optional)
- Ghi âm giọng nói
- Gửi audio để transcribe

---

### 4. Chat Page

#### [MODIFY] `src/app/ai-practice/page.tsx`
- Hiển thị danh sách topics

#### [NEW] `src/app/ai-practice/[topicId]/page.tsx`
- Giao diện chat thực tế
- Integration với API route

---

### 5. Database

#### [MODIFY] `ai_conversations` table
- Lưu lịch sử chat của user
- Load lại conversation cũ

---

## Files to Create

| File | Purpose |
|------|---------|
| `src/app/api/chat/route.ts` | AI chat API endpoint |
| `src/components/chat/ChatWindow.tsx` | Chat UI container |
| `src/components/chat/ChatMessage.tsx` | Message bubble |
| `src/components/chat/index.ts` | Export barrel |
| `src/app/ai-practice/[topicId]/page.tsx` | Chat page |
| `src/lib/ai/gemini.ts` or `src/lib/ai/openai.ts` | AI client |

---

## Implementation Order

1. Chọn AI provider (cần user input)
2. Tạo API route cho chat
3. Tạo chat components
4. Tạo chat page
5. Test conversation flow
6. (Optional) Add speech features

---

## Estimated Time: 1-2 hours
