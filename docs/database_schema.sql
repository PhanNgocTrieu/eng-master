-- EnglishMaster Database Schema
-- Run this in Supabase SQL Editor

-- 1. Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  subscription_type TEXT DEFAULT 'free' CHECK (subscription_type IN ('free', 'premium')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  thumbnail_url TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Lessons table
CREATE TABLE IF NOT EXISTS lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  content JSONB DEFAULT '{}',
  vocabulary JSONB DEFAULT '[]',
  audio_url TEXT,
  video_url TEXT,
  duration_minutes INTEGER,
  order_index INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. User Progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT FALSE,
  quiz_score INTEGER,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- 5. Stories table
CREATE TABLE IF NOT EXISTS stories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  content TEXT NOT NULL,
  audio_url TEXT,
  thumbnail_url TEXT,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  category TEXT,
  reading_time_minutes INTEGER,
  is_premium BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Resources table
CREATE TABLE IF NOT EXISTS resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  file_size_bytes INTEGER,
  category TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. AI Conversations table
CREATE TABLE IF NOT EXISTS ai_conversations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  messages JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Courses policies
CREATE POLICY "Published courses are viewable by everyone" ON courses
  FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can manage courses" ON courses
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Lessons policies
CREATE POLICY "Lessons are viewable by everyone" ON lessons
  FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can manage lessons" ON lessons
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- User progress policies
CREATE POLICY "Users can view own progress" ON user_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON user_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON user_progress
  FOR UPDATE USING (auth.uid() = user_id);

-- Stories policies
CREATE POLICY "Published stories are viewable by everyone" ON stories
  FOR SELECT USING (is_published = true);

-- Resources policies
CREATE POLICY "Resources are viewable by everyone" ON resources
  FOR SELECT USING (true);

-- AI Conversations policies
CREATE POLICY "Users can manage own conversations" ON ai_conversations
  FOR ALL USING (auth.uid() = user_id);

-- Trigger to create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_lessons_updated_at BEFORE UPDATE ON lessons
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Insert sample data
INSERT INTO courses (title, description, level, is_premium, order_index) VALUES
  ('Tiếng Anh Giao Tiếp Cơ Bản', 'Học 500+ từ vựng và mẫu câu giao tiếp hàng ngày. Phù hợp cho người mới bắt đầu.', 'beginner', false, 1),
  ('Tiếng Anh Nhà Hàng & Khách Sạn', 'Hội thoại thực tế tại nhà hàng, khách sạn. Gọi món, đặt phòng, thanh toán.', 'beginner', false, 2),
  ('Tiếng Anh Du Lịch', 'Tự tin giao tiếp khi du lịch nước ngoài. Đặt vé, hỏi đường, mua sắm.', 'intermediate', false, 3),
  ('Tiếng Anh Công Sở', 'Giao tiếp trong môi trường văn phòng. Email, họp, báo cáo, thuyết trình.', 'intermediate', true, 4),
  ('Phỏng Vấn Xin Việc bằng Tiếng Anh', 'Chuẩn bị cho buổi phỏng vấn tiếng Anh. Câu hỏi thường gặp và cách trả lời.', 'intermediate', true, 5),
  ('Tiếng Anh Thương Mại Nâng Cao', 'Đàm phán, thương lượng, ký kết hợp đồng. Dành cho người đi làm.', 'advanced', true, 6)
ON CONFLICT DO NOTHING;

-- Insert sample lessons for first course
INSERT INTO lessons (course_id, title, description, duration_minutes, order_index)
SELECT 
  c.id,
  lesson.title,
  lesson.description,
  lesson.duration,
  lesson.idx
FROM courses c
CROSS JOIN (VALUES 
  ('Chào hỏi cơ bản - Greetings', 'Học các cách chào hỏi phổ biến trong tiếng Anh', 15, 1),
  ('Giới thiệu bản thân - Introducing Yourself', 'Cách giới thiệu tên, tuổi, nghề nghiệp', 20, 2),
  ('Số đếm và Ngày tháng - Numbers & Dates', 'Học cách đọc số, ngày tháng, năm', 25, 3),
  ('Hỏi đường - Asking for Directions', 'Từ vựng và mẫu câu hỏi đường', 20, 4),
  ('Mua sắm - Shopping', 'Hội thoại khi đi mua sắm, hỏi giá', 25, 5)
) AS lesson(title, description, duration, idx)
WHERE c.title = 'Tiếng Anh Giao Tiếp Cơ Bản'
ON CONFLICT DO NOTHING;

-- Insert sample stories
INSERT INTO stories (title, description, content, level, category, reading_time_minutes, is_premium) VALUES
  ('The Lost Key', 'Tom tìm thấy một chiếc chìa khóa bí ẩn...', 'Tom was walking in the park when he found a strange key...', 'beginner', 'Adventure', 5, false),
  ('A Day at the Beach', 'Một ngày tuyệt vời tại bãi biển cùng gia đình...', 'Last summer, my family and I went to the beach...', 'beginner', 'Family', 4, false),
  ('The New Job', 'Sarah bắt đầu công việc mới tại một công ty công nghệ...', 'Sarah was nervous on her first day at the new company...', 'intermediate', 'Career', 8, false),
  ('Travel to Paris', 'Chuyến du lịch Paris đáng nhớ và những bài học tiếng Anh...', 'When I arrived in Paris, I was amazed by the beauty...', 'intermediate', 'Travel', 10, true)
ON CONFLICT DO NOTHING;

-- Insert sample resources
INSERT INTO resources (title, description, file_url, category, is_premium, download_count) VALUES
  ('500 Từ Vựng Cơ Bản Nhất', 'Bộ từ vựng thiết yếu cho người mới bắt đầu', '/resources/500-tu-vung.pdf', 'Từ vựng', false, 5234),
  ('100 Mẫu Câu Giao Tiếp Hàng Ngày', 'Các mẫu câu thường dùng trong cuộc sống', '/resources/100-mau-cau.pdf', 'Giao tiếp', false, 4521),
  ('Ngữ Pháp Tiếng Anh Toàn Tập', 'Tổng hợp ngữ pháp từ cơ bản đến nâng cao', '/resources/ngu-phap.pdf', 'Ngữ pháp', false, 3876),
  ('Tiếng Anh Phỏng Vấn Xin Việc', '50+ câu hỏi phỏng vấn và cách trả lời mẫu', '/resources/phong-van.pdf', 'Phỏng vấn', true, 2341)
ON CONFLICT DO NOTHING;
