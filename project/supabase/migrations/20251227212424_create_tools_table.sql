/*
  # Create AI Tools Member Area

  1. New Tables
    - `ai_tools`
      - `id` (uuid, primary key) - Unique identifier for each tool
      - `title` (text) - Tool name/title
      - `description` (text) - Tool description
      - `video_url` (text) - YouTube embed URL
      - `tool_url` (text) - URL to access the actual AI tool
      - `category` (text) - Category/type of tool
      - `order_index` (integer) - For custom ordering
      - `is_active` (boolean) - Whether the tool is active/visible
      - `created_at` (timestamptz) - Timestamp of creation
      - `updated_at` (timestamptz) - Timestamp of last update

  2. Security
    - Enable RLS on `ai_tools` table
    - Add policy for public read access (member area can be viewed by all authenticated users)

  3. Sample Data
    - Insert 9 sample AI tools with placeholder data
*/

CREATE TABLE IF NOT EXISTS ai_tools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  video_url text,
  tool_url text NOT NULL,
  category text DEFAULT 'General',
  order_index integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE ai_tools ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active AI tools"
  ON ai_tools
  FOR SELECT
  USING (is_active = true);

INSERT INTO ai_tools (title, description, video_url, tool_url, category, order_index) VALUES
  (
    'AI Content Writer',
    'Generate high-quality content for your blog, social media, and marketing materials with advanced AI technology.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Content Creation',
    1
  ),
  (
    'AI Image Generator',
    'Create stunning images from text descriptions. Perfect for designers, marketers, and content creators.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Design',
    2
  ),
  (
    'AI Video Editor',
    'Edit and enhance your videos automatically with AI-powered tools. Save time and improve quality.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Video',
    3
  ),
  (
    'AI Copywriting Assistant',
    'Write compelling copy for ads, emails, and sales pages. Boost conversions with AI-optimized messaging.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Marketing',
    4
  ),
  (
    'AI SEO Optimizer',
    'Optimize your content for search engines with AI-driven keyword research and content analysis.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'SEO',
    5
  ),
  (
    'AI Chatbot Builder',
    'Build intelligent chatbots for customer service, lead generation, and user engagement.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Automation',
    6
  ),
  (
    'AI Voice Generator',
    'Convert text to natural-sounding speech in multiple languages and voices.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Audio',
    7
  ),
  (
    'AI Code Assistant',
    'Get help writing, debugging, and optimizing code across multiple programming languages.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Development',
    8
  ),
  (
    'AI Data Analyzer',
    'Analyze complex data sets and generate insights with advanced AI algorithms.',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    '#',
    'Analytics',
    9
  );
