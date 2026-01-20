# 📘 Implementation Plan - English Learning Website

## Overview

Xây dựng website học tiếng Anh hoàn chỉnh với các tính năng:
- **Courses & Lessons**: Lộ trình học Beginner → Intermediate → Advanced
- **Stories**: Đọc truyện ngắn kèm audio
- **Quizzes**: Bài tập trắc nghiệm sau mỗi bài học
- **AI Chat**: Luyện hội thoại với AI theo chủ đề
- **Resources**: Tài liệu PDF miễn phí/Premium
- **User System**: Đăng ký, đăng nhập, phân quyền Free/Premium
- **Admin Dashboard**: Quản lý nội dung học tập

---

## User Review Required

> [!IMPORTANT]
> **Lựa chọn công nghệ cần xác nhận:**
> - **Backend**: Supabase (khuyến nghị - đơn giản, có sẵn Auth) hoặc Node.js/Express?
> - **AI Chat**: OpenAI API, Google Gemini API, hoặc mock tạm thời?
> - **Speech API**: Web Speech API (miễn phí) hoặc Google Cloud Speech (trả phí)?

> [!WARNING]
> **Chi phí cần cân nhắc:**
> - Supabase: Free tier (50,000 MAU, 500MB database, 1GB storage)
> - AI API: OpenAI ~$0.002/1K tokens, Gemini có free tier
> - Hosting: Vercel free tier cho frontend

---

## Proposed Architecture

### System Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend - Next.js 14"
        A[Pages] --> B[Components]
        B --> C[Hooks]
        C --> D[Lib/Services]
    end
    
    subgraph "Backend - Supabase"
        E[(PostgreSQL)] 
        F[Auth Service]
        G[Storage Bucket]
        H[Row Level Security]
    end
    
    subgraph "External Services"
        I[AI API - OpenAI/Gemini]
        J[Web Speech API]
    end
    
    D --> E
    D --> F
    D --> G
    D --> I
    B --> J
```

### Data Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant S as Supabase
    participant AI as AI Service
    
    U->>F: Login/Register
    F->>S: Auth Request
    S-->>F: Session Token
    
    U->>F: View Courses
    F->>S: Fetch Courses
    S-->>F: Course List
    
    U->>F: Take Quiz
    F->>S: Submit Answers
    S->>S: Calculate Score
    S-->>F: Results + Progress Update
    
    U->>F: AI Chat
    F->>AI: Send Message
    AI-->>F: AI Response
```

### Component Architecture

```mermaid
graph LR
    subgraph "Layout"
        L1[Navbar]
        L2[Footer]
        L3[Sidebar]
    end
    
    subgraph "Pages"
        P1[Home]
        P2[Courses]
        P3[CourseDetail]
        P4[Stories]
        P5[AIPractice]
        P6[Resources]
        P7[Auth]
        P8[Admin]
    end
    
    subgraph "UI Components"
        U1[CourseCard]
        U2[LessonCard]
        U3[ProgressBar]
        U4[AudioPlayer]
        U5[Button/Input]
    end
    
    subgraph "Feature Components"
        F1[Quiz]
        F2[ChatBot]
        F3[VoiceRecorder]
        F4[StoryReader]
    end
```

---

## Complete File Structure

```
new-english-app/
├── docs/
│   ├── implementation_plan.md      # This file
│   ├── database_schema.sql         # Database setup script
│   └── api_documentation.md        # API endpoints
│
├── src/
│   ├── app/
│   │   ├── globals.css             # Global styles
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Homepage
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx      # Login page
│   │   │   ├── register/page.tsx   # Register page
│   │   │   └── callback/route.ts   # OAuth callback
│   │   │
│   │   ├── courses/
│   │   │   ├── page.tsx            # Course listing
│   │   │   └── [courseId]/
│   │   │       ├── page.tsx        # Course detail
│   │   │       └── lessons/
│   │   │           └── [lessonId]/page.tsx  # Lesson view
│   │   │
│   │   ├── stories/
│   │   │   ├── page.tsx            # Story listing
│   │   │   └── [storyId]/page.tsx  # Story reader
│   │   │
│   │   ├── ai-practice/
│   │   │   ├── page.tsx            # AI chat main
│   │   │   └── topics/[topic]/page.tsx  # Topic-specific chat
│   │   │
│   │   ├── resources/
│   │   │   └── page.tsx            # PDF resources
│   │   │
│   │   ├── profile/
│   │   │   └── page.tsx            # User profile & progress
│   │   │
│   │   ├── admin/
│   │   │   ├── page.tsx            # Admin dashboard
│   │   │   ├── courses/page.tsx    # Manage courses
│   │   │   ├── stories/page.tsx    # Manage stories
│   │   │   └── users/page.tsx      # Manage users
│   │   │
│   │   └── api/
│   │       ├── ai/
│   │       │   └── chat/route.ts   # AI chat endpoint
│   │       └── webhooks/
│   │           └── stripe/route.ts # Payment webhook
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Navigation bar
│   │   │   ├── Footer.tsx          # Footer
│   │   │   ├── Sidebar.tsx         # Course sidebar
│   │   │   └── MobileMenu.tsx      # Mobile nav drawer
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx          # Button variants
│   │   │   ├── Input.tsx           # Form inputs
│   │   │   ├── Card.tsx            # Base card
│   │   │   ├── Modal.tsx           # Modal dialog
│   │   │   ├── Toast.tsx           # Notifications
│   │   │   ├── Skeleton.tsx        # Loading skeleton
│   │   │   ├── Badge.tsx           # Badge/tag
│   │   │   └── Avatar.tsx          # User avatar
│   │   │
│   │   ├── course/
│   │   │   ├── CourseCard.tsx      # Course preview card
│   │   │   ├── CourseGrid.tsx      # Course grid layout
│   │   │   ├── LessonCard.tsx      # Lesson item
│   │   │   ├── LessonContent.tsx   # Lesson display
│   │   │   ├── VocabularyList.tsx  # Vocabulary section
│   │   │   └── ProgressBar.tsx     # Learning progress
│   │   │
│   │   ├── story/
│   │   │   ├── StoryCard.tsx       # Story preview
│   │   │   ├── StoryReader.tsx     # Reading view
│   │   │   └── AudioPlayer.tsx     # Audio controls
│   │   │
│   │   ├── quiz/
│   │   │   ├── Quiz.tsx            # Quiz container
│   │   │   ├── Question.tsx        # Single question
│   │   │   ├── AnswerOption.tsx    # Answer choice
│   │   │   ├── QuizResult.tsx      # Score display
│   │   │   └── QuizProgress.tsx    # Question progress
│   │   │
│   │   ├── ai/
│   │   │   ├── ChatBot.tsx         # Chat interface
│   │   │   ├── ChatMessage.tsx     # Message bubble
│   │   │   ├── ChatInput.tsx       # Input with voice
│   │   │   ├── VoiceRecorder.tsx   # Voice input
│   │   │   ├── VoicePlayer.tsx     # TTS playback
│   │   │   └── TopicSelector.tsx   # Conversation topics
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx       # Login component
│   │   │   ├── RegisterForm.tsx    # Register component
│   │   │   ├── SocialAuth.tsx      # Google/Facebook login
│   │   │   └── AuthGuard.tsx       # Protected route wrapper
│   │   │
│   │   ├── admin/
│   │   │   ├── CourseEditor.tsx    # CRUD courses
│   │   │   ├── LessonEditor.tsx    # CRUD lessons
│   │   │   ├── QuizEditor.tsx      # Create quizzes
│   │   │   ├── StoryEditor.tsx     # CRUD stories
│   │   │   ├── ResourceUpload.tsx  # Upload PDFs
│   │   │   └── UserTable.tsx       # User management
│   │   │
│   │   └── home/
│   │       ├── Hero.tsx            # Hero section
│   │       ├── Features.tsx        # Feature highlights
│   │       ├── FeaturedCourses.tsx # Course showcase
│   │       ├── Testimonials.tsx    # User reviews
│   │       └── CTA.tsx             # Call to action
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts           # Browser client
│   │   │   ├── server.ts           # Server client
│   │   │   ├── middleware.ts       # Auth middleware
│   │   │   └── admin.ts            # Admin client
│   │   │
│   │   ├── ai/
│   │   │   ├── openai.ts           # OpenAI integration
│   │   │   ├── gemini.ts           # Gemini integration
│   │   │   ├── prompts.ts          # System prompts
│   │   │   └── conversation.ts     # Context management
│   │   │
│   │   ├── speech/
│   │   │   ├── recognition.ts      # Speech-to-Text
│   │   │   └── synthesis.ts        # Text-to-Speech
│   │   │
│   │   └── utils/
│   │       ├── cn.ts               # Class name merge
│   │       ├── format.ts           # Format helpers
│   │       └── validation.ts       # Form validation
│   │
│   ├── hooks/
│   │   ├── useAuth.ts              # Auth state
│   │   ├── useUser.ts              # User profile
│   │   ├── useCourses.ts           # Course data
│   │   ├── useLessons.ts           # Lesson data
│   │   ├── useProgress.ts          # Learning progress
│   │   ├── useQuiz.ts              # Quiz logic
│   │   ├── useStories.ts           # Story data
│   │   ├── useChat.ts              # AI chat state
│   │   ├── useSpeech.ts            # Voice features
│   │   └── useMediaQuery.ts        # Responsive
│   │
│   ├── types/
│   │   ├── index.ts                # Type exports
│   │   ├── database.ts             # DB types (generated)
│   │   ├── course.ts               # Course types
│   │   ├── quiz.ts                 # Quiz types
│   │   ├── user.ts                 # User types
│   │   └── ai.ts                   # AI types
│   │
│   ├── constants/
│   │   ├── routes.ts               # Route paths
│   │   ├── config.ts               # App config
│   │   └── topics.ts               # AI topics
│   │
│   └── styles/
│       └── components.css          # Component styles
│
├── public/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero-bg.jpg
│   │   └── icons/
│   ├── audio/                      # Sample audio files
│   └── fonts/
│
├── supabase/
│   ├── migrations/                 # DB migrations
│   │   └── 001_initial_schema.sql
│   └── seed.sql                    # Sample data
│
├── .env.local.example              # Environment vars template
├── .gitignore
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Database Schema

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_PROGRESS : tracks
    USERS ||--o{ USER_SUBSCRIPTIONS : has
    COURSES ||--|{ LESSONS : contains
    LESSONS ||--o{ QUIZZES : has
    LESSONS ||--o{ USER_PROGRESS : tracked_by
    STORIES ||--o{ STORY_PROGRESS : tracked_by
    USERS ||--o{ STORY_PROGRESS : tracks
    
    USERS {
        uuid id PK
        text email
        text full_name
        text avatar_url
        text role
        timestamp created_at
    }
    
    COURSES {
        uuid id PK
        text title
        text description
        text level
        text thumbnail_url
        boolean is_premium
        int order_index
    }
    
    LESSONS {
        uuid id PK
        uuid course_id FK
        text title
        jsonb content
        text audio_url
        int order_index
    }
    
    QUIZZES {
        uuid id PK
        uuid lesson_id FK
        text title
        jsonb questions
    }
    
    STORIES {
        uuid id PK
        text title
        text content
        text audio_url
        text level
        boolean is_premium
    }
    
    USER_PROGRESS {
        uuid id PK
        uuid user_id FK
        uuid lesson_id FK
        boolean completed
        int quiz_score
        timestamp completed_at
    }
    
    RESOURCES {
        uuid id PK
        text title
        text description
        text file_url
        boolean is_premium
        int download_count
    }
```

### SQL Schema

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles (extends Supabase Auth users)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    full_name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    subscription_type TEXT DEFAULT 'free' CHECK (subscription_type IN ('free', 'premium')),
    subscription_expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Courses
CREATE TABLE courses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    thumbnail_url TEXT,
    is_premium BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lessons
CREATE TABLE lessons (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    content JSONB DEFAULT '{}',
    vocabulary JSONB DEFAULT '[]',
    audio_url TEXT,
    video_url TEXT,
    duration_minutes INTEGER,
    order_index INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Quizzes
CREATE TABLE quizzes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    questions JSONB NOT NULL DEFAULT '[]',
    passing_score INTEGER DEFAULT 70,
    time_limit_minutes INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Progress
CREATE TABLE user_progress (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT FALSE,
    quiz_score INTEGER,
    quiz_attempts INTEGER DEFAULT 0,
    time_spent_minutes INTEGER DEFAULT 0,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, lesson_id)
);

-- Stories
CREATE TABLE stories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT NOT NULL,
    audio_url TEXT,
    thumbnail_url TEXT,
    level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    category TEXT,
    reading_time_minutes INTEGER,
    is_premium BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Story Progress
CREATE TABLE story_progress (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    story_id UUID REFERENCES stories(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    UNIQUE(user_id, story_id)
);

-- Resources (PDFs, documents)
CREATE TABLE resources (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    file_url TEXT NOT NULL,
    file_size_bytes INTEGER,
    category TEXT,
    is_premium BOOLEAN DEFAULT FALSE,
    download_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI Conversations (for history)
CREATE TABLE ai_conversations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    topic TEXT,
    messages JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE story_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

-- Policies (examples)
CREATE POLICY "Public courses are viewable by everyone" ON courses
    FOR SELECT USING (is_published = true);

CREATE POLICY "Users can view their own progress" ON user_progress
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress" ON user_progress
    FOR ALL USING (auth.uid() = user_id);
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/auth/callback` | OAuth callback |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | List all courses |
| GET | `/api/courses/:id` | Get course details |
| GET | `/api/courses/:id/lessons` | Get course lessons |
| POST | `/api/courses` | Create course (admin) |
| PUT | `/api/courses/:id` | Update course (admin) |

### Lessons & Quizzes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/lessons/:id` | Get lesson content |
| GET | `/api/lessons/:id/quiz` | Get lesson quiz |
| POST | `/api/lessons/:id/complete` | Mark lesson complete |
| POST | `/api/quizzes/:id/submit` | Submit quiz answers |

### Stories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stories` | List all stories |
| GET | `/api/stories/:id` | Get story content |
| POST | `/api/stories/:id/complete` | Mark story complete |

### AI Chat
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/chat` | Send chat message |
| GET | `/api/ai/topics` | Get conversation topics |
| GET | `/api/ai/history` | Get chat history |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/profile` | Update profile |
| GET | `/api/user/progress` | Get learning progress |

---

## UI/UX Design Specifications

### Color Palette
```css
:root {
  /* Primary - Blue (Trust, Learning) */
  --primary-50: #eff6ff;
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  --primary-700: #1d4ed8;
  
  /* Secondary - Orange (Energy, Action) */
  --secondary-50: #fff7ed;
  --secondary-500: #f97316;
  --secondary-600: #ea580c;
  
  /* Success - Green */
  --success-500: #22c55e;
  
  /* Warning - Yellow */
  --warning-500: #eab308;
  
  /* Error - Red */
  --error-500: #ef4444;
  
  /* Neutral */
  --gray-50: #f9fafb;
  --gray-900: #111827;
}
```

### Typography
```css
/* Font Family */
font-family: 'Inter', 'Noto Sans', sans-serif;

/* Headings */
h1: 2.5rem (40px), font-weight: 700
h2: 2rem (32px), font-weight: 600
h3: 1.5rem (24px), font-weight: 600
h4: 1.25rem (20px), font-weight: 500

/* Body */
body: 1rem (16px), font-weight: 400
small: 0.875rem (14px)
```

### Responsive Breakpoints
```css
/* Mobile First */
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
```

---

## Implementation Order

| Phase | Week | Tasks | Deliverables |
|-------|------|-------|--------------|
| 1 | 1 | Project setup, Layout, Design system | Running dev server |
| 2 | 1-2 | Homepage, Navbar, Footer | Complete homepage |
| 3 | 2 | Auth system, User profiles | Login/Register working |
| 4 | 2-3 | Course listing, Course detail | Browse courses |
| 5 | 3 | Lesson view, Audio player | View lessons |
| 6 | 3-4 | Quiz component, Progress tracking | Take quizzes |
| 7 | 4 | Story pages, Story reader | Read stories |
| 8 | 4-5 | AI Chat integration | Chat with AI |
| 9 | 5 | Voice input/output | Voice features |
| 10 | 5-6 | Resources page, Admin dashboard | Full admin |
| 11 | 6 | Testing, Optimization | Bug-free app |
| 12 | 6 | Deployment | Live website |

---

## Verification Plan

### Automated Tests
```bash
# TypeScript/Build check
npm run build

# Linting
npm run lint

# Unit tests
npm run test

# E2E tests
npm run test:e2e
```

### Manual Testing Checklist
- [ ] Homepage loads correctly
- [ ] Responsive on mobile/tablet/desktop
- [ ] User can register and login
- [ ] Courses display with correct data
- [ ] Lessons load with content
- [ ] Audio player works
- [ ] Quiz submits and scores correctly
- [ ] Progress saves correctly
- [ ] AI chat responds appropriately
- [ ] Voice input captures speech
- [ ] Voice output plays correctly
- [ ] Premium content restricted for free users
- [ ] Admin can create/edit content

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# AI
OPENAI_API_KEY=
# or
GOOGLE_GEMINI_API_KEY=

# Optional: Payment
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

> [!NOTE]
> Sau khi bạn approve kế hoạch này, tôi sẽ bắt đầu từ việc khởi tạo dự án Next.js và xây dựng từng phần theo thứ tự.
