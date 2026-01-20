import { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, Lock, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/config";
import type { Resource } from "@/types";

export const metadata: Metadata = {
    title: "Tài liệu học tiếng Anh",
    description: "Tải xuống các tài liệu PDF miễn phí và Premium để hỗ trợ học tiếng Anh.",
};

// Mock data
const mockResources: Resource[] = [
    {
        id: "1",
        title: "500 Từ Vựng Cơ Bản Nhất",
        description: "Bộ từ vựng thiết yếu cho người mới bắt đầu",
        file_url: "/resources/500-tu-vung.pdf",
        file_size_bytes: 2500000,
        category: "Từ vựng",
        is_premium: false,
        download_count: 5234,
        created_at: new Date().toISOString(),
    },
    {
        id: "2",
        title: "100 Mẫu Câu Giao Tiếp Hàng Ngày",
        description: "Các mẫu câu thường dùng trong cuộc sống",
        file_url: "/resources/100-mau-cau.pdf",
        file_size_bytes: 1800000,
        category: "Giao tiếp",
        is_premium: false,
        download_count: 4521,
        created_at: new Date().toISOString(),
    },
    {
        id: "3",
        title: "Ngữ Pháp Tiếng Anh Toàn Tập",
        description: "Tổng hợp ngữ pháp từ cơ bản đến nâng cao",
        file_url: "/resources/ngu-phap.pdf",
        file_size_bytes: 5200000,
        category: "Ngữ pháp",
        is_premium: false,
        download_count: 3876,
        created_at: new Date().toISOString(),
    },
    {
        id: "4",
        title: "Tiếng Anh Phỏng Vấn Xin Việc",
        description: "50+ câu hỏi phỏng vấn và cách trả lời mẫu",
        file_url: "/resources/phong-van.pdf",
        file_size_bytes: 3100000,
        category: "Phỏng vấn",
        is_premium: true,
        download_count: 2341,
        created_at: new Date().toISOString(),
    },
    {
        id: "5",
        title: "IELTS Writing Task 2 Templates",
        description: "Các mẫu bài essay và từ vựng band 7+",
        file_url: "/resources/ielts-writing.pdf",
        file_size_bytes: 4500000,
        category: "IELTS",
        is_premium: true,
        download_count: 1892,
        created_at: new Date().toISOString(),
    },
    {
        id: "6",
        title: "Email Tiếng Anh Công Sở",
        description: "100+ mẫu email cho môi trường văn phòng",
        file_url: "/resources/email-cong-so.pdf",
        file_size_bytes: 2800000,
        category: "Công việc",
        is_premium: true,
        download_count: 1567,
        created_at: new Date().toISOString(),
    },
];

const categories = ["Tất cả", "Từ vựng", "Giao tiếp", "Ngữ pháp", "Phỏng vấn", "IELTS", "Công việc"];

function formatFileSize(bytes: number): string {
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

function formatDownloads(count: number): string {
    return count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count.toString();
}

export default function ResourcesPage({
    searchParams,
}: {
    searchParams: { category?: string };
}) {
    const selectedCategory = searchParams.category || "Tất cả";

    let filteredResources = mockResources;
    if (selectedCategory !== "Tất cả") {
        filteredResources = filteredResources.filter(r => r.category === selectedCategory);
    }

    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* Header */}
            <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
                <div className="container-custom">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">Tài liệu học tập</h1>
                    <p className="text-lg text-green-100 max-w-2xl">
                        Tải xuống các tài liệu PDF chất lượng để hỗ trợ việc học tiếng Anh.
                        Nhiều tài liệu miễn phí có sẵn cho bạn.
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-16 z-30">
                <div className="container-custom py-4">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                        <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        {categories.map((category) => (
                            <Link
                                key={category}
                                href={`${ROUTES.resources}?category=${encodeURIComponent(category)}`}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === category
                                    ? "bg-green-600 text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
                                    }`}
                            >
                                {category}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources Grid */}
            <section className="section">
                <div className="container-custom">
                    <p className="text-muted mb-6">
                        Hiển thị {filteredResources.length} tài liệu
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredResources.map((resource) => (
                            <div
                                key={resource.id}
                                className="card p-6 hover-lift"
                            >
                                <div className="flex items-start gap-4">
                                    <div className={cn(
                                        "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                                        resource.is_premium ? "bg-yellow-100" : "bg-green-100"
                                    )}>
                                        <FileText className={cn(
                                            "w-6 h-6",
                                            resource.is_premium ? "text-yellow-600" : "text-green-600"
                                        )} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="font-semibold line-clamp-2">{resource.title}</h3>
                                            {resource.is_premium && (
                                                <span className="flex-shrink-0 flex items-center gap-1 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                                                    <Lock className="w-3 h-3" />
                                                    Premium
                                                </span>
                                            )}
                                        </div>
                                        {resource.description && (
                                            <p className="text-sm text-muted mt-1 line-clamp-2">
                                                {resource.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                    <div className="flex items-center gap-4 text-sm text-muted">
                                        {resource.file_size_bytes && (
                                            <span>{formatFileSize(resource.file_size_bytes)}</span>
                                        )}
                                        <span>{formatDownloads(resource.download_count)} lượt tải</span>
                                    </div>

                                    {resource.is_premium ? (
                                        <Link
                                            href={ROUTES.register}
                                            className="btn-sm btn-secondary"
                                        >
                                            Nâng cấp
                                        </Link>
                                    ) : (
                                        <button className="btn-sm bg-green-600 text-white hover:bg-green-700 inline-flex items-center gap-1">
                                            <Download className="w-4 h-4" />
                                            Tải xuống
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Premium CTA */}
            <section className="section">
                <div className="container-custom">
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-3xl p-8 md:p-12 text-center">
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">
                            Mở khóa tất cả tài liệu Premium
                        </h2>
                        <p className="text-muted max-w-2xl mx-auto mb-6">
                            Nâng cấp lên Premium để truy cập toàn bộ kho tài liệu chất lượng cao,
                            bao gồm IELTS, TOEIC, Business English và nhiều hơn nữa.
                        </p>
                        <Link
                            href={ROUTES.register}
                            className="btn-secondary btn-lg inline-flex items-center gap-2"
                        >
                            <Lock className="w-5 h-5" />
                            Nâng cấp Premium
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
