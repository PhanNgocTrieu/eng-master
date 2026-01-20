import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  MessageCircle,
  FileText,
  CheckCircle,
  Play,
  Sparkles,
  Mic,
  Brain,
  Zap,
  Star
} from "lucide-react";
import { ROUTES, CHAT_TOPICS } from "@/constants/config";

// Features data
const features = [
  {
    icon: BookOpen,
    title: "Lộ trình học bài bản",
    description: "Từ cơ bản đến nâng cao với các khóa học được thiết kế khoa học",
    color: "bg-blue-500",
  },
  {
    icon: MessageCircle,
    title: "Luyện với AI thông minh",
    description: "Hội thoại thực tế với AI, nhận phản hồi và sửa lỗi ngay lập tức",
    color: "bg-purple-500",
  },
  {
    icon: Mic,
    title: "Luyện phát âm chuẩn",
    description: "Ghi âm và so sánh phát âm của bạn với người bản xứ",
    color: "bg-green-500",
  },
  {
    icon: FileText,
    title: "Truyện & Tài liệu phong phú",
    description: "Học qua truyện ngắn thú vị và tài liệu PDF chất lượng",
    color: "bg-orange-500",
  },
];

// Stats data
const stats = [
  { value: "10,000+", label: "Học viên" },
  { value: "500+", label: "Bài học" },
  { value: "50+", label: "Chủ đề hội thoại" },
  { value: "98%", label: "Hài lòng" },
];

// Levels data
const levels = [
  {
    level: "Beginner",
    title: "Cơ bản",
    description: "Từ vựng cơ bản, mẫu câu giao tiếp đơn giản",
    features: ["500+ từ vựng thiết yếu", "Mẫu câu giao tiếp hàng ngày", "Phát âm cơ bản"],
    color: "from-green-400 to-emerald-500",
  },
  {
    level: "Intermediate",
    title: "Trung cấp",
    description: "Hội thoại ngắn, ngữ pháp quan trọng",
    features: ["Hội thoại theo tình huống", "Ngữ pháp nâng cao", "Luyện nghe hiểu"],
    color: "from-yellow-400 to-orange-500",
  },
  {
    level: "Advanced",
    title: "Nâng cao",
    description: "Luyện nghe-nói qua story thực tế",
    features: ["Thảo luận chuyên sâu", "Tiếng Anh thương mại", "Chuẩn bị IELTS/TOEIC"],
    color: "from-red-400 to-pink-500",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center gradient-hero text-white overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary-400/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Học tiếng Anh với AI thông minh</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Nói tiếng Anh{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                  tự tin
                </span>{" "}
                chỉ sau{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-400">
                  3 tháng
                </span>
              </h1>

              <p className="text-lg md:text-xl text-blue-100 max-w-xl">
                Phương pháp học tập kết hợp công nghệ AI hiện đại.
                Luyện nói với AI, nhận phản hồi ngay lập tức,
                và tiến bộ mỗi ngày.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={ROUTES.register}
                  className="btn bg-white text-primary-700 hover:bg-gray-100 btn-lg group"
                >
                  Bắt đầu miễn phí
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href={ROUTES.courses}
                  className="btn border-2 border-white/30 text-white hover:bg-white/10 btn-lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Xem khóa học
                </Link>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-sm font-medium"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-blue-100">10,000+ học viên tin dùng</p>
                </div>
              </div>
            </div>

            {/* Right Content - Chat Preview */}
            <div className="relative hidden lg:block animate-slide-up">
              <div className="glass-card p-6 space-y-4 max-w-md ml-auto">
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <div className="w-12 h-12 rounded-full gradient-secondary flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">AI Language Partner</h3>
                    <p className="text-sm text-blue-200">Đang hoạt động</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-white/10 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                    <p className="text-sm">
                      Hi! I&apos;m your English practice partner. Let&apos;s talk about ordering food at a restaurant. What would you like to order?
                    </p>
                  </div>
                  <div className="bg-primary-500/50 rounded-2xl rounded-tr-none p-4 max-w-[80%] ml-auto">
                    <p className="text-sm">
                      I&apos;d like to have a cup of coffee, please.
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                    <p className="text-sm">
                      Great! ✨ &quot;I&apos;d like&quot; is perfect for polite requests. Would you like anything else with your coffee?
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <div className="flex-1 bg-white/10 rounded-full px-4 py-2 text-sm text-blue-200">
                    Nhập tin nhắn...
                  </div>
                  <button className="w-10 h-10 rounded-full gradient-secondary flex items-center justify-center">
                    <Mic className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-float">
                <CheckCircle className="w-4 h-4 inline mr-1" />
                Phản hồi tức thì
              </div>
              <div className="absolute -bottom-4 -right-4 bg-secondary-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-float" style={{ animationDelay: "0.5s" }}>
                <Mic className="w-4 h-4 inline mr-1" />
                Hỗ trợ giọng nói
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="var(--background)" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 -mt-1 bg-[var(--background)]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section bg-[var(--background-secondary)]">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tại sao chọn <span className="gradient-text">EnglishMaster</span>?
            </h2>
            <p className="text-lg text-muted">
              Kết hợp phương pháp học tập hiện đại với công nghệ AI
              để mang đến trải nghiệm học tiếng Anh hiệu quả nhất.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card p-6 hover-lift group"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Lộ trình học tập <span className="gradient-text">3 cấp độ</span>
            </h2>
            <p className="text-lg text-muted">
              Từ người mới bắt đầu đến thành thạo,
              mỗi cấp độ được thiết kế phù hợp với trình độ của bạn.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {levels.map((level, index) => (
              <div
                key={index}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${level.color} rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity`} />
                <div className="card p-8 relative">
                  <div className={`inline-block px-4 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${level.color} text-white mb-4`}>
                    {level.level}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{level.title}</h3>
                  <p className="text-muted mb-6">{level.description}</p>
                  <ul className="space-y-3">
                    {level.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={ROUTES.courses}
                    className="btn-outline w-full mt-6 justify-center group"
                  >
                    Xem khóa học
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Practice Topics Section */}
      <section className="section bg-[var(--background-secondary)]">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Luyện hội thoại <span className="gradient-text">với AI</span>
            </h2>
            <p className="text-lg text-muted">
              Chọn chủ đề và bắt đầu hội thoại thực tế.
              AI sẽ đóng vai và giúp bạn luyện tập mọi lúc, mọi nơi.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHAT_TOPICS.map((topic) => (
              <Link
                key={topic.id}
                href={ROUTES.aiTopic(topic.id)}
                className="card p-6 hover-lift group cursor-pointer"
              >
                <div className="text-4xl mb-4">{topic.icon}</div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors">
                  {topic.name}
                </h3>
                <p className="text-muted">{topic.description}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href={ROUTES.aiPractice}
              className="btn-primary btn-lg inline-flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Bắt đầu luyện tập
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl gradient-hero p-8 md:p-16 text-white text-center">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary-400/20 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>Miễn phí 7 ngày đầu tiên</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Sẵn sàng nói tiếng Anh tự tin?
              </h2>
              <p className="text-lg text-blue-100 mb-8">
                Tham gia cùng hơn 10,000 học viên đang cải thiện tiếng Anh mỗi ngày.
                Đăng ký ngay để nhận 7 ngày dùng thử miễn phí!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={ROUTES.register}
                  className="btn bg-white text-primary-700 hover:bg-gray-100 btn-lg"
                >
                  Đăng ký miễn phí
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href={ROUTES.courses}
                  className="btn border-2 border-white/30 text-white hover:bg-white/10 btn-lg"
                >
                  Khám phá khóa học
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
