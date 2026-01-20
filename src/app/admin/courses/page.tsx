import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Edit, Trash2, Eye, BookOpen } from "lucide-react";
import type { Course } from "@/types";

async function getCourses() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("courses")
        .select("*")
        .order("order_index");

    if (error) {
        console.error("Error fetching courses:", error);
        return [];
    }
    return data as Course[];
}

export default async function AdminCoursesPage() {
    const courses = await getCourses();

    const levelLabels: Record<string, { text: string; class: string }> = {
        beginner: { text: "Cơ bản", class: "bg-green-100 text-green-700" },
        intermediate: { text: "Trung cấp", class: "bg-yellow-100 text-yellow-700" },
        advanced: { text: "Nâng cao", class: "bg-red-100 text-red-700" },
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Quản lý khóa học</h1>
                    <p className="text-gray-600 dark:text-gray-400">Tạo và quản lý các khóa học tiếng Anh</p>
                </div>
                <Link
                    href="/admin/courses/new"
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Thêm khóa học
                </Link>
            </div>

            {/* Courses Table */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Khóa học</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Trình độ</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Loại</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Trạng thái</th>
                            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900 dark:text-white">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {courses.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                    <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                                    <p>Chưa có khóa học nào</p>
                                    <Link href="/admin/courses/new" className="text-primary-600 hover:underline">
                                        Tạo khóa học đầu tiên
                                    </Link>
                                </td>
                            </tr>
                        ) : (
                            courses.map((course) => (
                                <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                                                <BookOpen className="w-5 h-5 text-primary-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">{course.title}</p>
                                                <p className="text-sm text-gray-500 line-clamp-1">{course.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${levelLabels[course.level || "beginner"]?.class}`}>
                                            {levelLabels[course.level || "beginner"]?.text}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {course.is_premium ? (
                                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">Premium</span>
                                        ) : (
                                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">Miễn phí</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {course.is_published ? (
                                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Đã xuất bản</span>
                                        ) : (
                                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">Nháp</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={`/admin/courses/${course.id}/lessons`}
                                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400"
                                                title="Quản lý bài học"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Link>
                                            <Link
                                                href={`/admin/courses/${course.id}/edit`}
                                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400"
                                                title="Chỉnh sửa"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Link>
                                            <button
                                                className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg text-red-600"
                                                title="Xóa"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
