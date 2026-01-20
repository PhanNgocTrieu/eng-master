"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Filter, Search, Loader2 } from "lucide-react";
import { CourseCard } from "@/components/ui";
import { ROUTES } from "@/constants/config";
import { createClient } from "@/lib/supabase/client";
import type { Course } from "@/types";

const levels = [
    { value: "all", label: "Tất cả" },
    { value: "beginner", label: "Cơ bản" },
    { value: "intermediate", label: "Trung cấp" },
    { value: "advanced", label: "Nâng cao" },
];

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedLevel, setSelectedLevel] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const supabase = createClient();

    // Fetch courses from Supabase
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setLoading(true);
                setError(null);

                let query = supabase
                    .from("courses")
                    .select("*")
                    .eq("is_published", true)
                    .order("order_index");

                if (selectedLevel !== "all") {
                    query = query.eq("level", selectedLevel);
                }

                const { data, error: fetchError } = await query;

                if (fetchError) {
                    throw fetchError;
                }

                setCourses(data || []);
            } catch (err) {
                console.error("Error fetching courses:", err);
                setError("Không thể tải danh sách khóa học. Vui lòng thử lại sau.");
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, [selectedLevel, supabase]);

    // Filter courses by search query (client-side)
    const filteredCourses = searchQuery
        ? courses.filter(
            (c) =>
                c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.description?.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : courses;

    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* Header */}
            <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
                <div className="container-custom">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">Khóa học tiếng Anh</h1>
                    <p className="text-lg text-blue-100 max-w-2xl">
                        Khám phá các khóa học được thiết kế bài bản, từ cơ bản đến nâng cao.
                        Học theo lộ trình phù hợp với trình độ của bạn.
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-16 z-30">
                <div className="container-custom py-4">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                        {/* Level filter */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
                            <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                            {levels.map((level) => (
                                <button
                                    key={level.value}
                                    onClick={() => setSelectedLevel(level.value)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedLevel === level.value
                                            ? "bg-primary-600 text-white"
                                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                        }`}
                                >
                                    {level.label}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className="relative w-full sm:w-auto">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Tìm khóa học..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input pl-10 w-full sm:w-64"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Grid */}
            <section className="section">
                <div className="container-custom">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
                            <span className="ml-3 text-muted">Đang tải khóa học...</span>
                        </div>
                    ) : error ? (
                        <div className="text-center py-12">
                            <p className="text-red-500 mb-4">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="btn-primary"
                            >
                                Thử lại
                            </button>
                        </div>
                    ) : filteredCourses.length > 0 ? (
                        <>
                            <p className="text-muted mb-6">
                                Hiển thị {filteredCourses.length} khóa học
                            </p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredCourses.map((course) => (
                                    <CourseCard key={course.id} course={course} />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-xl font-medium mb-2">Không tìm thấy khóa học</p>
                            <p className="text-muted">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
