import { Metadata } from "next";
import Link from "next/link";
import { Clock, BookOpen, Lock, Headphones, Filter } from "lucide-react";
import { cn, getLevelColor, getLevelLabel } from "@/lib/utils";
import { ROUTES } from "@/constants/config";
import type { Story } from "@/types";

export const metadata: Metadata = {
    title: "Truyện tiếng Anh",
    description: "Học tiếng Anh qua các câu chuyện ngắn thú vị. Nghe audio và đọc truyện với các cấp độ từ dễ đến khó.",
};

// Mock data
const mockStories: Story[] = [
    {
        id: "1",
        title: "The Lost Key",
        description: "Tom tìm thấy một chiếc chìa khóa bí ẩn...",
        content: "",
        audio_url: null,
        thumbnail_url: null,
        level: "beginner",
        category: "Adventure",
        reading_time_minutes: 5,
        is_premium: false,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "2",
        title: "A Day at the Beach",
        description: "Một ngày tuyệt vời tại bãi biển cùng gia đình...",
        content: "",
        audio_url: null,
        thumbnail_url: null,
        level: "beginner",
        category: "Family",
        reading_time_minutes: 4,
        is_premium: false,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "3",
        title: "The New Job",
        description: "Sarah bắt đầu công việc mới tại một công ty công nghệ...",
        content: "",
        audio_url: null,
        thumbnail_url: null,
        level: "intermediate",
        category: "Career",
        reading_time_minutes: 8,
        is_premium: false,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "4",
        title: "Travel to Paris",
        description: "Chuyến du lịch Paris đáng nhớ và những bài học tiếng Anh...",
        content: "",
        audio_url: null,
        thumbnail_url: null,
        level: "intermediate",
        category: "Travel",
        reading_time_minutes: 10,
        is_premium: true,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "5",
        title: "The Business Meeting",
        description: "Cuộc họp kinh doanh quan trọng với đối tác quốc tế...",
        content: "",
        audio_url: null,
        thumbnail_url: null,
        level: "advanced",
        category: "Business",
        reading_time_minutes: 12,
        is_premium: true,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "6",
        title: "Climate Change Discussion",
        description: "Cuộc thảo luận về biến đổi khí hậu tại hội nghị quốc tế...",
        content: "",
        audio_url: null,
        thumbnail_url: null,
        level: "advanced",
        category: "Environment",
        reading_time_minutes: 15,
        is_premium: true,
        is_published: true,
        created_at: new Date().toISOString(),
    },
];

const levels = [
    { value: "all", label: "Tất cả" },
    { value: "beginner", label: "Cơ bản" },
    { value: "intermediate", label: "Trung cấp" },
    { value: "advanced", label: "Nâng cao" },
];

export default function StoriesPage({
    searchParams,
}: {
    searchParams: { level?: string };
}) {
    const selectedLevel = searchParams.level || "all";

    let filteredStories = mockStories;
    if (selectedLevel !== "all") {
        filteredStories = filteredStories.filter(s => s.level === selectedLevel);
    }

    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* Header */}
            <section className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-16">
                <div className="container-custom">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">Truyện tiếng Anh</h1>
                    <p className="text-lg text-purple-100 max-w-2xl">
                        Học tiếng Anh qua các câu chuyện ngắn thú vị.
                        Mỗi câu chuyện đều có audio để bạn luyện nghe và phát âm.
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-16 z-30">
                <div className="container-custom py-4">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                        <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        {levels.map((level) => (
                            <Link
                                key={level.value}
                                href={`${ROUTES.stories}?level=${level.value}`}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedLevel === level.value
                                        ? "bg-purple-600 text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
                                    }`}
                            >
                                {level.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stories Grid */}
            <section className="section">
                <div className="container-custom">
                    <p className="text-muted mb-6">
                        Hiển thị {filteredStories.length} truyện
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredStories.map((story) => (
                            <Link
                                key={story.id}
                                href={ROUTES.storyDetail(story.id)}
                                className="card group hover-lift block"
                            >
                                {/* Thumbnail */}
                                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-purple-400 to-indigo-500">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <BookOpen className="w-16 h-16 text-white/50" />
                                    </div>

                                    {/* Badges */}
                                    <div className="absolute top-3 left-3">
                                        <span className={cn("badge", getLevelColor(story.level))}>
                                            {getLevelLabel(story.level)}
                                        </span>
                                    </div>

                                    {story.is_premium && (
                                        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-yellow-500 text-yellow-900 text-xs font-medium rounded-full">
                                            <Lock className="w-3 h-3" />
                                            Premium
                                        </div>
                                    )}

                                    {story.audio_url && (
                                        <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                                            <Headphones className="w-4 h-4 text-purple-600" />
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    {story.category && (
                                        <span className="text-xs font-medium text-purple-600 dark:text-purple-400 mb-1 block">
                                            {story.category}
                                        </span>
                                    )}
                                    <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                                        {story.title}
                                    </h3>
                                    {story.description && (
                                        <p className="text-muted text-sm mb-4 line-clamp-2">
                                            {story.description}
                                        </p>
                                    )}

                                    <div className="flex items-center gap-4 text-sm text-muted">
                                        {story.reading_time_minutes && (
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                <span>{story.reading_time_minutes} phút đọc</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
