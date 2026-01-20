"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "./useAuth";
import type { UserProgress, CourseProgress } from "@/types";

export function useProgress() {
    const { user } = useAuth();
    const [progress, setProgress] = useState<UserProgress[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const supabase = createClient();

    // Fetch user's progress
    useEffect(() => {
        const fetchProgress = async () => {
            if (!user) {
                setProgress([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from("user_progress")
                    .select("*")
                    .eq("user_id", user.id);

                if (error) throw error;

                setProgress(data || []);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchProgress();
    }, [user, supabase]);

    // Mark lesson as complete
    const markLessonComplete = useCallback(
        async (lessonId: string, quizScore?: number) => {
            if (!user) return { error: "Not authenticated" };

            try {
                const { data, error } = await supabase
                    .from("user_progress")
                    .upsert({
                        user_id: user.id,
                        lesson_id: lessonId,
                        completed: true,
                        quiz_score: quizScore,
                        completed_at: new Date().toISOString(),
                    })
                    .select()
                    .single();

                if (error) throw error;

                // Update local state
                setProgress(prev => {
                    const existing = prev.findIndex(p => p.lesson_id === lessonId);
                    if (existing >= 0) {
                        const updated = [...prev];
                        updated[existing] = data;
                        return updated;
                    }
                    return [...prev, data];
                });

                return { data };
            } catch (err) {
                return { error: (err as Error).message };
            }
        },
        [user, supabase]
    );

    // Get progress for a specific course
    const getCourseProgress = useCallback(
        async (courseId: string): Promise<CourseProgress | null> => {
            if (!user) return null;

            try {
                // Get all lessons in the course
                const { data: lessons, error: lessonsError } = await supabase
                    .from("lessons")
                    .select("id")
                    .eq("course_id", courseId);

                if (lessonsError) throw lessonsError;

                const lessonIds = lessons?.map(l => l.id) || [];
                const completedLessons = progress.filter(
                    p => lessonIds.includes(p.lesson_id) && p.completed
                );

                return {
                    course_id: courseId,
                    total_lessons: lessonIds.length,
                    completed_lessons: completedLessons.length,
                    percentage: lessonIds.length > 0
                        ? (completedLessons.length / lessonIds.length) * 100
                        : 0,
                    last_lesson_id: completedLessons[completedLessons.length - 1]?.lesson_id || null,
                };
            } catch {
                return null;
            }
        },
        [user, progress, supabase]
    );

    // Check if a lesson is completed
    const isLessonCompleted = useCallback(
        (lessonId: string) => {
            return progress.some(p => p.lesson_id === lessonId && p.completed);
        },
        [progress]
    );

    return {
        progress,
        loading,
        error,
        markLessonComplete,
        getCourseProgress,
        isLessonCompleted,
    };
}
