import { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Mic, ArrowRight, Sparkles, Zap } from "lucide-react";
import { ROUTES, CHAT_TOPICS } from "@/constants/config";

export const metadata: Metadata = {
    title: "Luyện với AI",
    description: "Luyện hội thoại tiếng Anh với AI thông minh. Chọn chủ đề và bắt đầu nói chuyện ngay.",
};

export default function AIPracticePage() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* Header */}
            <section className="bg-gradient-to-r from-secondary-500 to-orange-600 text-white py-16">
                <div className="container-custom">
                    <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-6 h-6 text-yellow-300" />
                        <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                            Powered by AI
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">
                        Luyện hội thoại với AI
                    </h1>
                    <p className="text-lg text-orange-100 max-w-2xl">
                        Chọn một chủ đề và bắt đầu hội thoại thực tế với AI.
                        Nhận phản hồi về ngữ pháp, từ vựng và phát âm ngay lập tức.
                    </p>
                </div>
            </section>

            {/* Features */}
            <section className="py-8 border-b border-gray-200 dark:border-gray-800">
                <div className="container-custom">
                    <div className="grid sm:grid-cols-3 gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-secondary-100 dark:bg-secondary-900/30 flex items-center justify-center">
                                <MessageCircle className="w-5 h-5 text-secondary-600" />
                            </div>
                            <div>
                                <p className="font-medium">Hội thoại tự nhiên</p>
                                <p className="text-sm text-muted">Chat như người thật</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                <Mic className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <p className="font-medium">Hỗ trợ giọng nói</p>
                                <p className="text-sm text-muted">Nói và nghe</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                <Zap className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="font-medium">Phản hồi tức thì</p>
                                <p className="text-sm text-muted">Sửa lỗi ngay lập tức</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Topics Grid */}
            <section className="section">
                <div className="container-custom">
                    <h2 className="text-2xl font-bold mb-2">Chọn chủ đề hội thoại</h2>
                    <p className="text-muted mb-8">
                        Mỗi chủ đề được thiết kế với các tình huống thực tế để bạn luyện tập
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CHAT_TOPICS.map((topic) => (
                            <Link
                                key={topic.id}
                                href={ROUTES.aiTopic(topic.id)}
                                className="card p-6 hover-lift group cursor-pointer"
                            >
                                <div className="text-5xl mb-4">{topic.icon}</div>
                                <h3 className="text-xl font-semibold mb-2 group-hover:text-secondary-600 transition-colors">
                                    {topic.name}
                                </h3>
                                <p className="text-muted mb-4">{topic.description}</p>
                                <div className="flex items-center text-secondary-600 font-medium text-sm group-hover:gap-2 transition-all">
                                    Bắt đầu nói chuyện
                                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tips Section */}
            <section className="section bg-[var(--background-secondary)]">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-2xl font-bold mb-4">Mẹo luyện nói hiệu quả</h2>
                        <div className="grid sm:grid-cols-2 gap-6 text-left mt-8">
                            <div className="card p-5">
                                <h3 className="font-semibold mb-2">💬 Đừng ngại mắc lỗi</h3>
                                <p className="text-sm text-muted">
                                    AI sẽ nhẹ nhàng sửa lỗi và giải thích. Mắc lỗi là cách học tốt nhất!
                                </p>
                            </div>
                            <div className="card p-5">
                                <h3 className="font-semibold mb-2">🎯 Tập trung vào giao tiếp</h3>
                                <p className="text-sm text-muted">
                                    Đừng quá lo lắng về ngữ pháp hoàn hảo. Quan trọng là truyền đạt được ý.
                                </p>
                            </div>
                            <div className="card p-5">
                                <h3 className="font-semibold mb-2">🔄 Luyện tập đều đặn</h3>
                                <p className="text-sm text-muted">
                                    10 phút mỗi ngày tốt hơn 1 giờ mỗi tuần. Tạo thói quen luyện tập.
                                </p>
                            </div>
                            <div className="card p-5">
                                <h3 className="font-semibold mb-2">🎤 Sử dụng giọng nói</h3>
                                <p className="text-sm text-muted">
                                    Nói to ra ngoài giúp bạn luyện phát âm và tự tin hơn khi giao tiếp.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
