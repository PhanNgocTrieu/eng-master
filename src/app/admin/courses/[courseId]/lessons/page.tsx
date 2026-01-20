import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Edit, Trash2, ArrowLeft, BookOpen } from "lucide-react";
import type { Lesson } from "@/types";

interface PageProps {
    params: { courseId: string };
}

async function getCourseWithLessons(courseId: string) {
    const supabase = await createClient();

    const [courseRes, lessonsRes] = await Promise.all([
        supabase.from("courses").select("*").eq("id", courseId).single(),
        supabase.from("lessons").select("*").eq("course_id", courseId).order("order_index"),
    ]);

    return {
        course: courseRes.data,
        lessons: (lessonsRes.data || []) as Lesson[],
    };
}

export default async function CourseLessonsPage({ params }: PageProps) {
    const { course, lessons } = await getCourseWithLessons(params.courseId);

    if (!course) {
        return (
            <div className="p-8">
                <p>Không tìm thấy khóa học</p>
                <Link href="/admin/courses" className="text-primary-600 hover:underline">
                    Quay lại danh sách
                </Link>
            </div>
        );
    }

    return (
        <div className="p-8">
            {/* Back */}
            <Link
                href="/admin/courses"
                className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
            >
                <ArrowLeft className="w-4 h-4" />
                Quay lại danh sách khóa học
            </Link>

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{course.title}</h1>
                    <p className="text-gray-600 dark:text-gray-400">Quản lý bài học trong khóa này</p>
                </div>
                <Link
                    href={`/admin/courses/${params.courseId}/lessons/new`}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Thêm bài học
                </Link>
            </div>

            {/* Lessons List */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                {lessons.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                        <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>Chưa có bài học nào</p>
                        <Link href={`/admin/courses/${params.courseId}/lessons/new`} className="text-primary-600 hover:underline">
                            Tạo bài học đầu tiên
                        </Link>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                        {lessons.map((lesson, index) => (
                            <div key={lesson.id} className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                <div className="flex items-center gap-4">
                                    <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-sm font-bold text-primary-600">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white">{lesson.title}</p>
                                        <p className="text-sm text-gray-500">{lesson.description || "Chưa có mô tả"}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {lesson.duration_minutes && (
                                        <span className="text-sm text-gray-500">{lesson.duration_minutes} phút</span>
                                    )}
                                    <Link
                                        href={`/admin/courses/${params.courseId}/lessons/${lesson.id}/edit`}
                                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </Link>
                                    <button className="p-2 hover:bg-red-100 rounded-lg text-red-600">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
