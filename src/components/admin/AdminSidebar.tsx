"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    BookOpen,
    FileText,
    Download,
    Users,
    Settings,
    ChevronLeft
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNavItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Khóa học", href: "/admin/courses", icon: BookOpen },
    { label: "Truyện ngắn", href: "/admin/stories", icon: FileText },
    { label: "Tài liệu", href: "/admin/resources", icon: Download },
    { label: "Người dùng", href: "/admin/users", icon: Users },
    { label: "Cài đặt", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 min-h-screen bg-gray-900 text-white flex flex-col">
            {/* Logo */}
            <div className="p-4 border-b border-gray-800">
                <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white">
                    <ChevronLeft className="w-4 h-4" />
                    <span className="text-sm">Quay lại trang chủ</span>
                </Link>
                <h1 className="text-xl font-bold mt-4">Admin Panel</h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {adminNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href ||
                        (item.href !== "/admin" && pathname.startsWith(item.href));

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                                isActive
                                    ? "bg-primary-600 text-white"
                                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-gray-800 text-xs text-gray-500">
                EnglishMaster Admin v1.0
            </div>
        </aside>
    );
}
