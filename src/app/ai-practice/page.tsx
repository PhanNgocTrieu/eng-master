import { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, BookOpen, Sparkles } from "lucide-react";
import { ROUTES } from "@/constants/config";

export const metadata: Metadata = {
    title: "Luyện nói với AI - EnglishMaster",
    description: "Luyện tập hội thoại tiếng Anh với AI thông minh. Sắp ra mắt!",
};

export default function AIPracticePage() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* Header */}
            <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
                <div className="container-custom text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm mb-6">
                        <Sparkles className="w-4 h-4" />
                        Sắp ra mắt
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">
                        Luyện nói với AI
                    </h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Tính năng luyện hội thoại với AI thông minh đang được phát triển.
                        Hãy quay lại sau nhé!
                    </p>
                </div>
            </section>

            {/* Coming Soon Content */}
            <section className="section">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto text-center">
                        {/* Icon */}
                        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <MessageCircle className="w-12 h-12 text-white" />
                        </div>

                        {/* Features Preview */}
                        <h2 className="text-2xl font-bold mb-6">
                            Tính năng sẽ có trong tương lai
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-4 mb-12 text-left">
                            <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                                <h3 className="font-semibold mb-2">🗣️ Luyện hội thoại</h3>
                                <p className="text-sm text-muted">
                                    Trò chuyện với AI về nhiều chủ đề như mua sắm, du lịch, phỏng vấn...
                                </p>
                            </div>
                            <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                                <h3 className="font-semibold mb-2">✏️ Sửa lỗi ngữ pháp</h3>
                                <p className="text-sm text-muted">
                                    AI sẽ nhẹ nhàng chỉ ra lỗi sai và gợi ý cách nói tự nhiên hơn.
                                </p>
                            </div>
                            <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                                <h3 className="font-semibold mb-2">🎤 Nhận diện giọng nói</h3>
                                <p className="text-sm text-muted">
                                    Nói trực tiếp bằng microphone, AI sẽ nghe và phản hồi.
                                </p>
                            </div>
                            <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                                <h3 className="font-semibold mb-2">🔊 Phát âm chuẩn</h3>
                                <p className="text-sm text-muted">
                                    Nghe AI phát âm để học theo và cải thiện kỹ năng nghe.
                                </p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="p-6 bg-primary-50 dark:bg-primary-900/20 rounded-2xl">
                            <h3 className="font-semibold mb-2">Trong khi chờ đợi...</h3>
                            <p className="text-muted mb-4">
                                Hãy khám phá các khóa học và luyện tập với nội dung có sẵn!
                            </p>
                            <Link href={ROUTES.courses} className="btn-primary inline-flex items-center gap-2">
                                <BookOpen className="w-4 h-4" />
                                Xem khóa học
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
