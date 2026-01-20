"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Course, Lesson } from "@/types";

export function useCourses(level?: string) {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const supabase = createClient();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setLoading(true);
                let query = supabase
                    .from("courses")
                    .select("*, lessons:lessons(count)")
                    .eq("is_published", true)
                    .order("order_index");

                if (level && level !== "all") {
                    query = query.eq("level", level);
                }

                const { data, error } = await query;

                if (error) throw error;

                // Transform data to include lessons_count
                const coursesWithCount = data?.map(course => ({
                    ...course,
                    lessons_count: course.lessons?.[0]?.count || 0,
                })) || [];

                setCourses(coursesWithCount);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, [level, supabase]);

    return { courses, loading, error };
}

export function useCourse(courseId: string) {
    const [course, setCourse] = useState<Course | null>(null);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const supabase = createClient();

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                setLoading(true);

                // Fetch course
                const { data: courseData, error: courseError } = await supabase
                    .from("courses")
                    .select("*")
                    .eq("id", courseId)
                    .single();

                if (courseError) throw courseError;

                // Fetch lessons
                const { data: lessonsData, error: lessonsError } = await supabase
                    .from("lessons")
                    .select("*")
                    .eq("course_id", courseId)
                    .order("order_index");

                if (lessonsError) throw lessonsError;

                setCourse(courseData);
                setLessons(lessonsData || []);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        if (courseId) {
            fetchCourse();
        }
    }, [courseId, supabase]);

    return { course, lessons, loading, error };
}

export function useLesson(lessonId: string) {
    const [lesson, setLesson] = useState<Lesson | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const supabase = createClient();

    useEffect(() => {
        const fetchLesson = async () => {
            try {
                setLoading(true);

                const { data, error } = await supabase
                    .from("lessons")
                    .select("*")
                    .eq("id", lessonId)
                    .single();

                if (error) throw error;

                setLesson(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        if (lessonId) {
            fetchLesson();
        }
    }, [lessonId, supabase]);

    return { lesson, loading, error };
}
