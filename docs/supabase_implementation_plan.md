# Phase 4: Supabase Backend Implementation Plan

## Overview

Thiết lập Supabase làm backend cho website học tiếng Anh, bao gồm Authentication, Database, và Storage.

---

## Prerequisites

> [!IMPORTANT]
> **Cần có tài khoản Supabase:**
> 1. Đăng ký tại https://supabase.com
> 2. Tạo project mới
> 3. Lấy `Project URL` và `anon key` từ Settings → API

---

## Implementation Steps

### Step 1: Environment Setup

#### [MODIFY] `.env.local`
```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

### Step 2: Supabase Client Setup

#### [NEW] `src/lib/supabase/client.ts`
- Browser client cho client-side components
- Sử dụng `createBrowserClient` từ `@supabase/ssr`

#### [NEW] `src/lib/supabase/server.ts`
- Server client cho Server Components và Route Handlers
- Sử dụng `createServerClient` với cookies

#### [NEW] `src/lib/supabase/middleware.ts`
- Middleware để refresh auth tokens
- Handle session management

---

### Step 3: Database Schema

Chạy SQL sau trong Supabase SQL Editor:

```sql
-- 1. Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  subscription_type TEXT DEFAULT 'free' CHECK (subscription_type IN ('free', 'premium')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Courses table
CREATE TABLE courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  thumbnail_url TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Lessons table
CREATE TABLE lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  content JSONB DEFAULT '{}',
  vocabulary JSONB DEFAULT '[]',
  audio_url TEXT,
  duration_minutes INTEGER,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. User Progress table
CREATE TABLE user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT FALSE,
  quiz_score INTEGER,
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, lesson_id)
);

-- 5. Stories table
CREATE TABLE stories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  audio_url TEXT,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  category TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Resources table
CREATE TABLE resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  category TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public profiles viewable" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Published courses viewable" ON courses FOR SELECT USING (is_published = true);
CREATE POLICY "Published lessons viewable" ON lessons FOR SELECT USING (true);
CREATE POLICY "Published stories viewable" ON stories FOR SELECT USING (true);
CREATE POLICY "Resources viewable" ON resources FOR SELECT USING (true);

CREATE POLICY "Users manage own progress" ON user_progress 
  FOR ALL USING (auth.uid() = user_id);

-- Trigger to create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, avatar_url)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'avatar_url');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

---

### Step 4: Authentication Integration

#### [MODIFY] `src/app/login/page.tsx`
- Tích hợp `supabase.auth.signInWithPassword()`
- Handle OAuth providers (Google, Facebook)

#### [MODIFY] `src/app/register/page.tsx`
- Tích hợp `supabase.auth.signUp()`
- Gửi metadata (full_name) khi đăng ký

#### [NEW] `src/app/auth/callback/route.ts`
- Handle OAuth callback
- Exchange code for session

#### [NEW] `src/middleware.ts`
- Refresh session tokens
- Protect authenticated routes

---

### Step 5: Data Fetching Hooks

#### [NEW] `src/hooks/useAuth.ts`
```typescript
// Functions:
// - useUser(): Get current user
// - signIn(email, password)
// - signUp(email, password, name)
// - signOut()
// - signInWithProvider(provider)
```

#### [NEW] `src/hooks/useCourses.ts`
```typescript
// Functions:
// - getCourses(level?)
// - getCourse(id)
// - getLessons(courseId)
// - getLesson(id)
```

#### [NEW] `src/hooks/useProgress.ts`
```typescript
// Functions:
// - getUserProgress()
// - markLessonComplete(lessonId, score)
// - getCourseProgress(courseId)
```

---

### Step 6: Update Pages with Real Data

| Page | Changes |
|------|---------|
| `/courses` | Fetch from Supabase instead of mock data |
| `/courses/[id]` | Fetch course + lessons from DB |
| `/stories` | Fetch stories from DB |
| `/resources` | Fetch resources from DB |

---

## Files to Create/Modify

| Action | File | Description |
|--------|------|-------------|
| NEW | `src/lib/supabase/client.ts` | Browser client |
| NEW | `src/lib/supabase/server.ts` | Server client |
| NEW | `src/middleware.ts` | Auth middleware |
| NEW | `src/app/auth/callback/route.ts` | OAuth callback |
| NEW | `src/hooks/useAuth.ts` | Auth hook |
| NEW | `src/hooks/useCourses.ts` | Courses hook |
| NEW | `src/hooks/useProgress.ts` | Progress hook |
| MODIFY | `src/app/login/page.tsx` | Add Supabase auth |
| MODIFY | `src/app/register/page.tsx` | Add Supabase signup |
| MODIFY | `src/app/courses/page.tsx` | Real data fetching |
| MODIFY | `src/app/courses/[courseId]/page.tsx` | Real data |
| MODIFY | `src/app/stories/page.tsx` | Real data |
| MODIFY | `src/app/resources/page.tsx` | Real data |
| NEW | `.env.local` | Environment variables |

---

## Verification Plan

### Manual Testing
1. Đăng ký tài khoản mới → Profile được tạo
2. Đăng nhập/Đăng xuất → Session hoạt động
3. Xem courses → Data load từ Supabase
4. Mark lesson complete → Progress lưu vào DB

### Commands
```bash
npm run build  # Verify no type errors
npm run dev    # Test functionality
```

---

## Estimated Time: 2-3 hours

> [!NOTE]
> Sau khi bạn cung cấp Supabase credentials, tôi sẽ bắt đầu implement.
