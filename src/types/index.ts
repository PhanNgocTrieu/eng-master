// User types
export interface User {
    id: string;
    email: string;
    full_name: string | null;
    avatar_url: string | null;
    role: "user" | "admin";
    subscription_type: "free" | "premium";
    subscription_expires_at: string | null;
    created_at: string;
}

// Course types
export interface Course {
    id: string;
    title: string;
    description: string | null;
    level: "beginner" | "intermediate" | "advanced";
    thumbnail_url: string | null;
    is_premium: boolean;
    is_published: boolean;
    order_index: number;
    created_at: string;
    lessons_count?: number;
    completed_lessons?: number;
}

// Lesson types
export interface Lesson {
    id: string;
    course_id: string;
    title: string;
    description: string | null;
    content: LessonContent;
    vocabulary: VocabularyItem[];
    audio_url: string | null;
    video_url: string | null;
    duration_minutes: number | null;
    order_index: number;
    is_published: boolean;
    created_at: string;
}

export interface LessonContent {
    introduction?: string;
    sections?: ContentSection[];
    summary?: string;
}

export interface ContentSection {
    title: string;
    content: string;
    type: "text" | "dialogue" | "grammar" | "practice";
}

export interface VocabularyItem {
    word: string;
    pronunciation: string;
    meaning: string;
    example: string;
    audio_url?: string;
}

// Quiz types
export interface Quiz {
    id: string;
    lesson_id: string;
    title: string;
    description: string | null;
    questions: QuizQuestion[];
    passing_score: number;
    time_limit_minutes: number | null;
}

export interface QuizQuestion {
    id: string;
    question: string;
    type: "multiple_choice" | "fill_blank" | "true_false";
    options: string[];
    correct_answer: number | string;
    explanation?: string;
}

export interface QuizResult {
    quiz_id: string;
    score: number;
    total_questions: number;
    correct_answers: number;
    time_taken_seconds: number;
    passed: boolean;
}

// Story types
export interface Story {
    id: string;
    title: string;
    description: string | null;
    content: string;
    audio_url: string | null;
    thumbnail_url: string | null;
    level: "beginner" | "intermediate" | "advanced";
    category: string | null;
    reading_time_minutes: number | null;
    is_premium: boolean;
    is_published: boolean;
    created_at: string;
}

// Resource types
export interface Resource {
    id: string;
    title: string;
    description: string | null;
    file_url: string;
    file_size_bytes: number | null;
    category: string | null;
    is_premium: boolean;
    download_count: number;
    created_at: string;
}

// Progress types
export interface UserProgress {
    id: string;
    user_id: string;
    lesson_id: string;
    completed: boolean;
    quiz_score: number | null;
    quiz_attempts: number;
    time_spent_minutes: number;
    completed_at: string | null;
}

export interface CourseProgress {
    course_id: string;
    total_lessons: number;
    completed_lessons: number;
    percentage: number;
    last_lesson_id: string | null;
}

// AI Chat types
export interface ChatMessage {
    id: string;
    role: "user" | "assistant" | "system";
    content: string;
    timestamp: string;
    audio_url?: string;
}

export interface Conversation {
    id: string;
    user_id: string;
    topic: string;
    messages: ChatMessage[];
    created_at: string;
    updated_at: string;
}

export interface ChatTopic {
    id: string;
    name: string;
    description: string;
    icon: string;
    prompt: string;
}

// Navigation types
export interface NavItem {
    label: string;
    href: string;
    icon?: string;
    badge?: string;
    children?: NavItem[];
}

// API Response types
export interface ApiResponse<T> {
    data: T | null;
    error: string | null;
    success: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}
