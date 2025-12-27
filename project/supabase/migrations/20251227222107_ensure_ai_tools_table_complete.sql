/*
  # Ensure AI Tools Table is Complete

  1. Tables
    - `ai_tools` - Main table for storing AI tools information
      - `id` (uuid, primary key) - Unique identifier
      - `title` (text) - Tool name
      - `description` (text) - Tool description
      - `video_url` (text, nullable) - YouTube/video tutorial URL
      - `tool_url` (text) - Link to the actual tool
      - `category` (text) - Tool category/type
      - `order_index` (integer) - Display order
      - `is_active` (boolean) - Published/unpublished status
      - `is_maintenance` (boolean) - Maintenance mode flag
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `ai_tools` table
    - Add policy for public read access (SELECT)
    - No write access from client (admin will use service role)
    
  3. Sample Data
    - Insert demo AI tools for testing
*/

-- Create ai_tools table if not exists
CREATE TABLE IF NOT EXISTS ai_tools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  video_url text,
  tool_url text NOT NULL,
  category text DEFAULT 'General',
  order_index integer DEFAULT 0,
  is_active boolean DEFAULT true,
  is_maintenance boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE ai_tools ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view active tools (public access)
DROP POLICY IF EXISTS "Anyone can view active tools" ON ai_tools;
CREATE POLICY "Anyone can view active tools"
  ON ai_tools
  FOR SELECT
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_ai_tools_is_active ON ai_tools(is_active);
CREATE INDEX IF NOT EXISTS idx_ai_tools_order_index ON ai_tools(order_index);
CREATE INDEX IF NOT EXISTS idx_ai_tools_category ON ai_tools(category);

-- Function to update updated_at
CREATE OR REPLACE FUNCTION update_ai_tools_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for updated_at
DROP TRIGGER IF EXISTS ai_tools_updated_at ON ai_tools;
CREATE TRIGGER ai_tools_updated_at
  BEFORE UPDATE ON ai_tools
  FOR EACH ROW
  EXECUTE FUNCTION update_ai_tools_updated_at();

-- Insert sample tools (only if table is empty)
INSERT INTO ai_tools (title, description, tool_url, category, order_index)
SELECT * FROM (VALUES
  ('ChatGPT Clone', 'AI chatbot assistant yang powerful untuk menjawab berbagai pertanyaan dan membantu pekerjaan sehari-hari', 'https://example.com/chatgpt', 'Conversational AI', 1),
  ('Image Generator', 'Generate gambar berkualitas tinggi dari deskripsi text menggunakan AI', 'https://example.com/image-gen', 'Image Generation', 2),
  ('Content Writer', 'Buat artikel, blog post, dan konten marketing dengan bantuan AI', 'https://example.com/writer', 'Content Creation', 3)
) AS sample_data(title, description, tool_url, category, order_index)
WHERE NOT EXISTS (SELECT 1 FROM ai_tools LIMIT 1);