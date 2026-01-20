"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface VocabItem {
    word: string;
    meaning: string;
    example?: string;
}

export default function NewLessonPage() {
    const router = useRouter();
    const params = useParams();
    const courseId = params.courseId as string;

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        duration_minutes: 15,
        order_index: 0,
        is_published: false,
    });

    const [vocabulary, setVocabulary] = useState<VocabItem[]>([
        { word: "", meaning: "", example: "" }
    ]);

    const addVocabItem = () => {
        setVocabulary([...vocabulary, { word: "", meaning: "", example: "" }]);
    };

    const removeVocabItem = (index: number) => {
        setVocabulary(vocabulary.filter((_, i) => i !== index));
    };

    const updateVocabItem = (index: number, field: keyof VocabItem, value: string) => {
        const updated = [...vocabulary];
        updated[index][field] = value;
        setVocabulary(updated);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const supabase = createClient();

            // Filter out empty vocab items
            const filteredVocab = vocabulary.filter(v => v.word.trim() && v.meaning.trim());

            const { error: insertError } = await supabase
                .from("lessons")
                .insert([{
                    ...formData,
                    course_id: courseId,
                    vocabulary: filteredVocab,
                }]);

            if (insertError) {
                throw insertError;
            }

            router.push(`/admin/courses/${courseId}/lessons`);
            router.refresh();
        } catch (err) {
            setError((err as Error).message || "Đã có lỗi xảy ra");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-3xl">
            {/* Header */}
            <Link
                href={`/admin/courses/${courseId}/lessons`}
                className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
            >
                <ArrowLeft className="w-4 h-4" />
                Quay lại danh sách bài học
            </Link>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Thêm bài học mới
            </h1>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-8">
                {error && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                        {error}
                    </div>
                )}

                {/* Basic Info */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-4">
                    <h2 className="text-lg font-semibold mb-4">Thông tin cơ bản</h2>

                    <div>
                        <label className="block text-sm font-medium mb-2">Tiêu đề bài học *</label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="input w-full"
                            placeholder="VD: Chào hỏi cơ bản - Greetings"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Mô tả</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="input w-full h-24 resize-none"
                            placeholder="Mô tả ngắn về bài học..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Thời lượng (phút)</label>
                            <input
                                type="number"
                                min="1"
                                value={formData.duration_minutes}
                                onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) || 15 })}
                                className="input w-full"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Thứ tự</label>
                            <input
                                type="number"
                                min="0"
                                value={formData.order_index}
                                onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                                className="input w-full"
                            />
                        </div>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={formData.is_published}
                            onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300"
                        />
                        <span className="text-sm">Xuất bản ngay</span>
                    </label>
                </div>

                {/* Vocabulary */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold">Từ vựng</h2>
                        <button
                            type="button"
                            onClick={addVocabItem}
                            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
                        >
                            <Plus className="w-4 h-4" />
                            Thêm từ
                        </button>
                    </div>

                    <div className="space-y-4">
                        {vocabulary.map((item, index) => (
                            <div key={index} className="flex gap-3 items-start">
                                <div className="flex-1 grid grid-cols-3 gap-2">
                                    <input
                                        type="text"
                                        value={item.word}
                                        onChange={(e) => updateVocabItem(index, "word", e.target.value)}
                                        className="input"
                                        placeholder="Từ tiếng Anh"
                                    />
                                    <input
                                        type="text"
                                        value={item.meaning}
                                        onChange={(e) => updateVocabItem(index, "meaning", e.target.value)}
                                        className="input"
                                        placeholder="Nghĩa tiếng Việt"
                                    />
                                    <input
                                        type="text"
                                        value={item.example || ""}
                                        onChange={(e) => updateVocabItem(index, "example", e.target.value)}
                                        className="input"
                                        placeholder="Ví dụ (tùy chọn)"
                                    />
                                </div>
                                {vocabulary.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeVocabItem(index)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary flex items-center gap-2"
                    >
                        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                        {loading ? "Đang lưu..." : "Tạo bài học"}
                    </button>
                    <Link href={`/admin/courses/${courseId}/lessons`} className="btn-ghost">
                        Hủy
                    </Link>
                </div>
            </form>
        </div>
    );
}
