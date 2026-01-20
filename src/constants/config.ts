// App configuration
export const APP_CONFIG = {
    name: "EnglishMaster",
    description: "Học tiếng Anh giao tiếp hiệu quả với AI",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    locale: "vi-VN",
} as const;

// Navigation routes
export const ROUTES = {
    home: "/",
    courses: "/courses",
    courseDetail: (id: string) => `/courses/${id}`,
    lessonDetail: (courseId: string, lessonId: string) => `/courses/${courseId}/lessons/${lessonId}`,
    stories: "/stories",
    storyDetail: (id: string) => `/stories/${id}`,
    aiPractice: "/ai-practice",
    aiTopic: (topic: string) => `/ai-practice/topics/${topic}`,
    resources: "/resources",
    profile: "/profile",
    login: "/login",
    register: "/register",
    admin: {
        dashboard: "/admin",
        courses: "/admin/courses",
        stories: "/admin/stories",
        resources: "/admin/resources",
        users: "/admin/users",
    },
} as const;

// Navigation items
export const NAV_ITEMS = [
    { label: "Trang chủ", href: ROUTES.home },
    { label: "Khóa học", href: ROUTES.courses },
    { label: "Truyện ngắn", href: ROUTES.stories },
    { label: "Luyện với AI", href: ROUTES.aiPractice },
    { label: "Tài liệu", href: ROUTES.resources },
] as const;

// AI Chat topics
export const CHAT_TOPICS = [
    {
        id: "daily",
        name: "Giao tiếp hàng ngày",
        description: "Các tình huống trong cuộc sống thường ngày",
        icon: "☀️",
        prompt: "You are a friendly English conversation partner helping with daily life situations.",
    },
    {
        id: "shopping",
        name: "Mua sắm",
        description: "Hội thoại khi đi mua sắm, trả giá",
        icon: "🛒",
        prompt: "You are a shop assistant helping the customer practice shopping conversations.",
    },
    {
        id: "restaurant",
        name: "Nhà hàng",
        description: "Gọi món, đặt bàn, thanh toán",
        icon: "🍽️",
        prompt: "You are a waiter at a restaurant helping the customer order food and drinks.",
    },
    {
        id: "travel",
        name: "Du lịch",
        description: "Đặt vé, hỏi đường, khách sạn",
        icon: "✈️",
        prompt: "You are a travel guide helping with travel-related conversations.",
    },
    {
        id: "interview",
        name: "Phỏng vấn xin việc",
        description: "Trả lời phỏng vấn bằng tiếng Anh",
        icon: "💼",
        prompt: "You are an HR interviewer conducting a job interview. Ask common interview questions.",
    },
    {
        id: "business",
        name: "Công việc văn phòng",
        description: "Họp, email, báo cáo",
        icon: "📊",
        prompt: "You are a colleague helping practice business English in office situations.",
    },
] as const;

// Level configuration
export const LEVELS = {
    beginner: {
        label: "Cơ bản",
        color: "green",
        description: "Dành cho người mới bắt đầu",
    },
    intermediate: {
        label: "Trung cấp",
        color: "yellow",
        description: "Có kiến thức cơ bản về tiếng Anh",
    },
    advanced: {
        label: "Nâng cao",
        color: "red",
        description: "Thành thạo tiếng Anh",
    },
} as const;

// Feature flags
export const FEATURES = {
    enableAI: true,
    enableVoice: true,
    enablePremium: true,
    enableAdmin: true,
} as const;
