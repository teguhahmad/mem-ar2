/*
  # Add Maintenance Mode to AI Tools

  1. Modified Tables
    - `ai_tools`
      - `is_maintenance` (boolean) - Whether the tool is in maintenance mode
      - Added default value of false for all existing rows

  2. Changes
    - Add is_maintenance column to track when tools are under maintenance
    - When a tool is in maintenance, users see a maintenance message instead of the tool URL
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'ai_tools' AND column_name = 'is_maintenance'
  ) THEN
    ALTER TABLE ai_tools ADD COLUMN is_maintenance boolean DEFAULT false;
  END IF;
END $$;
