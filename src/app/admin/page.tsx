import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { BookOpen, FileText, Download, Users, Plus } from "lucide-react";

async function getStats() {
    const supabase = await createClient();

    const [coursesRes, lessonsRes, storiesRes, resourcesRes] = await Promise.all([
        supabase.from("courses").select("*", { count: "exact", head: true }),
        supabase.from("lessons").select("*", { count: "exact", head: true }),
        supabase.from("stories").select("*", { count: "exact", head: true }),
        supabase.from("resources").select("*", { count: "exact", head: true }),
    ]);

    return {
        courses: coursesRes.count || 0,
        lessons: lessonsRes.count || 0,
        stories: storiesRes.count || 0,
        resources: resourcesRes.count || 0,
    };
}

export default async function AdminDashboard() {
    const stats = await getStats();

    const statCards = [
        { label: "Khóa học", value: stats.courses, icon: BookOpen, href: "/admin/courses", color: "blue" },
        { label: "Bài học", value: stats.lessons, icon: BookOpen, href: "/admin/courses", color: "green" },
        { label: "Truyện ngắn", value: stats.stories, icon: FileText, href: "/admin/stories", color: "purple" },
        { label: "Tài liệu", value: stats.resources, icon: Download, href: "/admin/resources", color: "orange" },
    ];

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                <p className="text-gray-600 dark:text-gray-400">Quản lý nội dung học tập</p>
            </div>

            {/* Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Link
                            key={stat.label}
                            href={stat.href}
                            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                                </div>
                            </div>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                            <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
                        </Link>
                    );
                })}
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Thao tác nhanh</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link
                        href="/admin/courses/new"
                        className="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                        <Plus className="w-5 h-5 text-primary-600" />
                        <span>Thêm khóa học</span>
                    </Link>
                    <Link
                        href="/admin/stories/new"
                        className="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                        <Plus className="w-5 h-5 text-purple-600" />
                        <span>Thêm truyện</span>
                    </Link>
                    <Link
                        href="/admin/resources/new"
                        className="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                        <Plus className="w-5 h-5 text-orange-600" />
                        <span>Thêm tài liệu</span>
                    </Link>
                    <Link
                        href="/admin/users"
                        className="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                        <Users className="w-5 h-5 text-green-600" />
                        <span>Quản lý người dùng</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
