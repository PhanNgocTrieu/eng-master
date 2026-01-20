"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    X,
    BookOpen,
    MessageCircle,
    FileText,
    Home,
    LogIn,
    LogOut,
    User,
    Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, ROUTES, APP_CONFIG } from "@/constants/config";
import { useAuth } from "@/hooks";

const iconMap: Record<string, React.ReactNode> = {
    "/": <Home className="w-4 h-4" />,
    "/courses": <BookOpen className="w-4 h-4" />,
    "/stories": <FileText className="w-4 h-4" />,
    "/ai-practice": <MessageCircle className="w-4 h-4" />,
    "/resources": <FileText className="w-4 h-4" />,
};

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, loading, signOut } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsUserMenuOpen(false);
    }, [pathname]);

    const handleSignOut = async () => {
        await signOut();
        router.push(ROUTES.home);
    };

    const getInitials = (name?: string | null, email?: string | null) => {
        if (name) {
            return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
        }
        if (email) {
            return email[0].toUpperCase();
        }
        return "U";
    };

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "glass shadow-lg py-2"
                    : "bg-transparent py-4"
            )}
        >
            <nav className="container-custom">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href={ROUTES.home} className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold gradient-text hidden sm:block">
                            {APP_CONFIG.name}
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
                                    pathname === item.href
                                        ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                                        : "text-gray-600 hover:text-primary-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                )}
                            >
                                {iconMap[item.href]}
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Auth Section */}
                    <div className="hidden md:flex items-center gap-3">
                        {loading ? (
                            <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
                        ) : user ? (
                            /* User Menu */
                            <div className="relative">
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center text-sm font-medium">
                                        {getInitials(user.user_metadata?.full_name, user.email)}
                                    </div>
                                    <span className="text-sm font-medium max-w-[150px] truncate">
                                        {user.user_metadata?.full_name || user.email?.split("@")[0]}
                                    </span>
                                </button>

                                {/* Dropdown */}
                                <AnimatePresence>
                                    {isUserMenuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
                                        >
                                            <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                                                <p className="font-medium truncate">
                                                    {user.user_metadata?.full_name || "User"}
                                                </p>
                                                <p className="text-sm text-muted truncate">{user.email}</p>
                                            </div>
                                            <div className="p-2">
                                                <Link
                                                    href="/profile"
                                                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                >
                                                    <User className="w-4 h-4" />
                                                    Hồ sơ
                                                </Link>
                                                <button
                                                    onClick={handleSignOut}
                                                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-red-600"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    Đăng xuất
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            /* Login Buttons */
                            <>
                                <Link
                                    href={ROUTES.login}
                                    className="btn-ghost flex items-center gap-2"
                                >
                                    <LogIn className="w-4 h-4" />
                                    Đăng nhập
                                </Link>
                                <Link
                                    href={ROUTES.register}
                                    className="btn-primary"
                                >
                                    Đăng ký miễn phí
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="md:hidden overflow-hidden"
                        >
                            <div className="pt-4 pb-2 space-y-1">
                                {NAV_ITEMS.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all",
                                            pathname === item.href
                                                ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                                                : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                        )}
                                    >
                                        {iconMap[item.href]}
                                        {item.label}
                                    </Link>
                                ))}
                                <hr className="my-3 border-gray-200 dark:border-gray-700" />

                                {user ? (
                                    <>
                                        <div className="px-4 py-2 text-sm text-muted">
                                            Đăng nhập với {user.email}
                                        </div>
                                        <button
                                            onClick={handleSignOut}
                                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Đăng xuất
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href={ROUTES.login}
                                            className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                        >
                                            <LogIn className="w-4 h-4" />
                                            Đăng nhập
                                        </Link>
                                        <div className="px-4 pt-2">
                                            <Link
                                                href={ROUTES.register}
                                                className="btn-primary w-full justify-center"
                                            >
                                                Đăng ký miễn phí
                                            </Link>
                                        </div>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
