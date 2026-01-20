import Link from "next/link";
import Image from "next/image";
import { BookOpen, Lock } from "lucide-react";
import { cn, getLevelColor, getLevelLabel } from "@/lib/utils";
import { ProgressBar } from "./ProgressBar";
import type { Course } from "@/types";
import { ROUTES } from "@/constants/config";

interface CourseCardProps {
    course: Course;
    progress?: number;
    showProgress?: boolean;
    className?: string;
}

export function CourseCard({ course, progress = 0, showProgress = false, className }: CourseCardProps) {
    const levelClass = getLevelColor(course.level);
    const levelLabel = getLevelLabel(course.level);

    return (
        <Link
            href={ROUTES.courseDetail(course.id)}
            className={cn("card group hover-lift block", className)}
        >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
                {course.thumbnail_url ? (
                    <Image
                        src={course.thumbnail_url}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center gradient-primary">
                        <BookOpen className="w-12 h-12 text-white/80" />
                    </div>
                )}

                {/* Premium badge */}
                {course.is_premium && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-yellow-500 text-yellow-900 text-xs font-medium rounded-full">
                        <Lock className="w-3 h-3" />
                        Premium
                    </div>
                )}

                {/* Level badge */}
                <div className={cn("absolute bottom-3 left-3 badge", levelClass)}>
                    {levelLabel}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {course.title}
                </h3>

                {course.description && (
                    <p className="text-muted text-sm mb-4 line-clamp-2">
                        {course.description}
                    </p>
                )}

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-muted mb-4">
                    {course.lessons_count !== undefined && (
                        <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            <span>{course.lessons_count} bài học</span>
                        </div>
                    )}
                </div>

                {/* Progress bar */}
                {showProgress && (
                    <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
                        <ProgressBar
                            value={progress}
                            showLabel
                            size="sm"
                            color="success"
                        />
                    </div>
                )}
            </div>
        </Link>
    );
}
