"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui";
import { APP_CONFIG, ROUTES } from "@/constants/config";
import { useAuth } from "@/hooks";

const benefits = [
    "Truy cập 100+ bài học miễn phí",
    "Luyện hội thoại với AI không giới hạn",
    "Theo dõi tiến độ học tập",
    "Tải tài liệu PDF miễn phí",
];

export default function RegisterPage() {
    const router = useRouter();
    const { signUp, signInWithProvider, loading: authLoading, error: authError } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự");
            return;
        }

        setIsLoading(true);

        const { data, error } = await signUp(formData.email, formData.password, formData.name);

        if (error) {
            setError(error.message || "Có lỗi xảy ra. Vui lòng thử lại.");
            setIsLoading(false);
        } else {
            // Check if email confirmation is required
            if (data?.user && !data.session) {
                setSuccess(true);
            } else {
                router.push(ROUTES.home);
            }
        }
    };

    const handleOAuthLogin = async (provider: "google" | "facebook") => {
        await signInWithProvider(provider);
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-[var(--background-secondary)]">
                <div className="w-full max-w-md text-center">
                    <div className="card p-8">
                        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h1 className="text-2xl font-bold mb-4">Kiểm tra email của bạn</h1>
                        <p className="text-muted mb-6">
                            Chúng tôi đã gửi email xác nhận đến <strong>{formData.email}</strong>.
                            Vui lòng nhấp vào link trong email để kích hoạt tài khoản.
                        </p>
                        <Link href={ROUTES.login} className="btn-primary">
                            Quay lại đăng nhập
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex py-12 px-4 bg-[var(--background-secondary)]">
            <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                {/* Left - Benefits */}
                <div className="hidden lg:block">
                    <h2 className="text-3xl font-bold mb-6">
                        Bắt đầu hành trình học tiếng Anh
                    </h2>
                    <p className="text-muted text-lg mb-8">
                        Đăng ký miễn phí và truy cập ngay vào kho tài liệu và bài học chất lượng cao.
                    </p>

                    <ul className="space-y-4">
                        {benefits.map((benefit, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                </div>
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-12 p-6 bg-primary-50 dark:bg-primary-900/20 rounded-2xl">
                        <p className="text-lg font-medium text-primary-700 dark:text-primary-300 mb-2">
                            &quot;Học tiếng Anh chưa bao giờ dễ dàng đến thế!&quot;
                        </p>
                        <p className="text-muted">
                            - Hơn 10,000 học viên đã tin tưởng sử dụng
                        </p>
                    </div>
                </div>

                {/* Right - Form */}
                <div className="w-full max-w-md mx-auto lg:mx-0">
                    {/* Logo */}
                    <div className="text-center lg:text-left mb-8">
                        <Link href={ROUTES.home} className="inline-flex items-center gap-2">
                            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                                <Sparkles className="w-7 h-7 text-white" />
                            </div>
                            <span className="text-2xl font-bold gradient-text">{APP_CONFIG.name}</span>
                        </Link>
                    </div>

                    {/* Register Card */}
                    <div className="card p-8">
                        <h1 className="text-2xl font-bold mb-2">Tạo tài khoản</h1>
                        <p className="text-muted mb-8">
                            Miễn phí và chỉ mất 30 giây
                        </p>

                        {(error || authError) && (
                            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
                                {error || authError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">
                                    Họ và tên
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="input pl-10"
                                        placeholder="Nguyễn Văn A"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">
                                    Email
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="input pl-10"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium mb-2">
                                    Mật khẩu
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        minLength={6}
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="input pl-10 pr-10"
                                        placeholder="Tối thiểu 6 ký tự"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="w-5 h-5" />
                                        ) : (
                                            <Eye className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Terms */}
                            <p className="text-sm text-muted">
                                Bằng cách đăng ký, bạn đồng ý với{" "}
                                <Link href="/terms" className="text-primary-600 hover:underline">
                                    Điều khoản sử dụng
                                </Link>{" "}
                                và{" "}
                                <Link href="/privacy" className="text-primary-600 hover:underline">
                                    Chính sách bảo mật
                                </Link>
                            </p>

                            {/* Submit */}
                            <Button
                                type="submit"
                                className="w-full"
                                size="lg"
                                isLoading={isLoading || authLoading}
                            >
                                Đăng ký miễn phí
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200 dark:border-gray-700" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white dark:bg-gray-800 text-muted">
                                    hoặc tiếp tục với
                                </span>
                            </div>
                        </div>

                        {/* Social Login */}
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => handleOAuthLogin("google")}
                                className="btn-ghost border border-gray-300 dark:border-gray-600 justify-center"
                            >
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                                    <path
                                        fill="currentColor"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                                Google
                            </button>
                            <button
                                onClick={() => handleOAuthLogin("facebook")}
                                className="btn-ghost border border-gray-300 dark:border-gray-600 justify-center"
                            >
                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                Facebook
                            </button>
                        </div>
                    </div>

                    {/* Login link */}
                    <p className="text-center mt-8 text-muted">
                        Đã có tài khoản?{" "}
                        <Link href={ROUTES.login} className="text-primary-600 hover:text-primary-700 font-medium">
                            Đăng nhập
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
