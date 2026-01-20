import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, ArrowLeft, CheckCircle, Lock, Play } from "lucide-react";
import { ProgressBar, Button } from "@/components/ui";
import { cn, getLevelColor, getLevelLabel } from "@/lib/utils";
import { ROUTES } from "@/constants/config";
import type { Course, Lesson } from "@/types";

// Mock data
const mockCourse: Course = {
    id: "1",
    title: "Tiếng Anh Giao Tiếp Cơ Bản",
    description: "Học 500+ từ vựng và mẫu câu giao tiếp hàng ngày. Khóa học này sẽ giúp bạn tự tin giao tiếp trong các tình huống thường ngày như chào hỏi, giới thiệu bản thân, hỏi đường, mua sắm và nhiều hơn nữa.",
    level: "beginner",
    thumbnail_url: null,
    is_premium: false,
    is_published: true,
    order_index: 1,
    created_at: new Date().toISOString(),
    lessons_count: 20,
};

const mockLessons: Lesson[] = [
    {
        id: "1",
        course_id: "1",
        title: "Chào hỏi cơ bản - Greetings",
        description: "Học các cách chào hỏi phổ biến trong tiếng Anh",
        content: { introduction: "", sections: [] },
        vocabulary: [],
        audio_url: null,
        video_url: null,
        duration_minutes: 15,
        order_index: 1,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "2",
        course_id: "1",
        title: "Giới thiệu bản thân - Introducing Yourself",
        description: "Cách giới thiệu tên, tuổi, nghề nghiệp",
        content: { introduction: "", sections: [] },
        vocabulary: [],
        audio_url: null,
        video_url: null,
        duration_minutes: 20,
        order_index: 2,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "3",
        course_id: "1",
        title: "Số đếm và Ngày tháng - Numbers & Dates",
        description: "Học cách đọc số, ngày tháng, năm",
        content: { introduction: "", sections: [] },
        vocabulary: [],
        audio_url: null,
        video_url: null,
        duration_minutes: 25,
        order_index: 3,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "4",
        course_id: "1",
        title: "Hỏi đường - Asking for Directions",
        description: "Từ vựng và mẫu câu hỏi đường",
        content: { introduction: "", sections: [] },
        vocabulary: [],
        audio_url: null,
        video_url: null,
        duration_minutes: 20,
        order_index: 4,
        is_published: true,
        created_at: new Date().toISOString(),
    },
    {
        id: "5",
        course_id: "1",
        title: "Mua sắm - Shopping",
        description: "Hội thoại khi đi mua sắm, hỏi giá",
        content: { introduction: "", sections: [] },
        vocabulary: [],
        audio_url: null,
        video_url: null,
        duration_minutes: 25,
        order_index: 5,
        is_published: true,
        created_at: new Date().toISOString(),
    },
];

// Completed lessons (mock user progress)
const completedLessons = ["1", "2"];

export async function generateMetadata({ params: _params }: { params: { courseId: string } }): Promise<Metadata> {
    return {
        title: mockCourse.title,
        description: mockCourse.description || "",
    };
}

export default function CourseDetailPage({ params: _params }: { params: { courseId: string } }) {
    const course = mockCourse;
    const lessons = mockLessons;
    const progress = (completedLessons.length / lessons.length) * 100;

    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* Header */}
            <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
                <div className="container-custom">
                    <Link
                        href={ROUTES.courses}
                        className="inline-flex items-center gap-2 text-blue-200 hover:text-white mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Quay lại danh sách khóa học
                    </Link>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <span className={cn("badge mb-4", getLevelColor(course.level))}>
                                {getLevelLabel(course.level)}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
                            <p className="text-lg text-blue-100 mb-6">{course.description}</p>

                            <div className="flex flex-wrap items-center gap-6 text-blue-100">
                                <div className="flex items-center gap-2">
                                    <BookOpen className="w-5 h-5" />
                                    <span>{lessons.length} bài học</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5" />
                                    <span>~{Math.round(lessons.reduce((acc, l) => acc + (l.duration_minutes || 0), 0) / 60)} giờ</span>
                                </div>
                            </div>
                        </div>

                        {/* Progress Card */}
                        <div className="glass-card p-6">
                            <h3 className="font-semibold text-lg mb-4">Tiến độ học tập</h3>
                            <ProgressBar value={progress} showLabel size="lg" color="success" />
                            <p className="text-sm text-blue-200 mt-3">
                                {completedLessons.length}/{lessons.length} bài học hoàn thành
                            </p>
                            <Button className="w-full mt-6 bg-white text-primary-700 hover:bg-gray-100">
                                <Play className="w-4 h-4 mr-2" />
                                Tiếp tục học
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Lessons List */}
            <section className="section">
                <div className="container-custom">
                    <h2 className="text-2xl font-bold mb-6">Nội dung khóa học</h2>

                    <div className="space-y-3">
                        {lessons.map((lesson, index) => {
                            const isCompleted = completedLessons.includes(lesson.id);
                            const isLocked = course.is_premium && index > 1; // Lock lessons after 2nd for premium

                            return (
                                <Link
                                    key={lesson.id}
                                    href={isLocked ? "#" : ROUTES.lessonDetail(course.id, lesson.id)}
                                    className={cn(
                                        "card flex items-center gap-4 p-4 group",
                                        isLocked && "opacity-60 cursor-not-allowed"
                                    )}
                                >
                                    {/* Lesson number / status */}
                                    <div
                                        className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-medium",
                                            isCompleted
                                                ? "bg-green-100 text-green-600"
                                                : isLocked
                                                    ? "bg-gray-100 text-gray-400"
                                                    : "bg-primary-100 text-primary-600"
                                        )}
                                    >
                                        {isCompleted ? (
                                            <CheckCircle className="w-5 h-5" />
                                        ) : isLocked ? (
                                            <Lock className="w-4 h-4" />
                                        ) : (
                                            index + 1
                                        )}
                                    </div>

                                    {/* Lesson info */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium group-hover:text-primary-600 transition-colors truncate">
                                            {lesson.title}
                                        </h3>
                                        {lesson.description && (
                                            <p className="text-sm text-muted truncate">{lesson.description}</p>
                                        )}
                                    </div>

                                    {/* Duration */}
                                    {lesson.duration_minutes && (
                                        <div className="flex items-center gap-1 text-sm text-muted flex-shrink-0">
                                            <Clock className="w-4 h-4" />
                                            <span>{lesson.duration_minutes} phút</span>
                                        </div>
                                    )}

                                    {/* Status badge */}
                                    {isCompleted && (
                                        <span className="badge badge-success flex-shrink-0">Hoàn thành</span>
                                    )}
                                    {isLocked && (
                                        <span className="badge bg-yellow-100 text-yellow-800 flex-shrink-0">Premium</span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Premium upsell */}
                    {course.is_premium && (
                        <div className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-2xl border border-yellow-200 dark:border-yellow-800">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
                                        Nâng cấp lên Premium
                                    </h3>
                                    <p className="text-yellow-700 dark:text-yellow-300">
                                        Mở khóa tất cả bài học và tính năng nâng cao
                                    </p>
                                </div>
                                <Button variant="secondary">
                                    Nâng cấp ngay
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
