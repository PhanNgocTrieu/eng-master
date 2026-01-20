import Link from "next/link";
import {
    Sparkles,
    Facebook,
    Youtube,
    Mail,
    Phone,
    MapPin
} from "lucide-react";
import { APP_CONFIG, ROUTES } from "@/constants/config";

const footerLinks = {
    product: [
        { label: "Khóa học", href: ROUTES.courses },
        { label: "Truyện tiếng Anh", href: ROUTES.stories },
        { label: "Luyện với AI", href: ROUTES.aiPractice },
        { label: "Tài liệu", href: ROUTES.resources },
    ],
    support: [
        { label: "Câu hỏi thường gặp", href: "/faq" },
        { label: "Hướng dẫn sử dụng", href: "/guide" },
        { label: "Liên hệ", href: "/contact" },
        { label: "Góp ý", href: "/feedback" },
    ],
    legal: [
        { label: "Điều khoản sử dụng", href: "/terms" },
        { label: "Chính sách bảo mật", href: "/privacy" },
        { label: "Chính sách hoàn tiền", href: "/refund" },
    ],
};

const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300">
            {/* Main Footer */}
            <div className="container-custom py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href={ROUTES.home} className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">
                                {APP_CONFIG.name}
                            </span>
                        </Link>
                        <p className="text-gray-400 mb-6 max-w-sm">
                            Nền tảng học tiếng Anh giao tiếp hiệu quả với công nghệ AI.
                            Học mọi lúc, mọi nơi với phương pháp tương tác thực tế.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm">
                                <Mail className="w-4 h-4 text-primary-400" />
                                <span>support@englishmaster.vn</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <Phone className="w-4 h-4 text-primary-400" />
                                <span>1900 xxxx xx</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <MapPin className="w-4 h-4 text-primary-400" />
                                <span>Hà Nội, Việt Nam</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-3 mt-6">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Sản phẩm</h3>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Hỗ trợ</h3>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Chính sách</h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container-custom py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm">
                            © {currentYear} {APP_CONFIG.name}. Bảo lưu mọi quyền.
                        </p>
                        <p className="text-gray-500 text-sm">
                            Made with ❤️ in Vietnam
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
