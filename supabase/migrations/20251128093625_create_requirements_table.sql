/*
  # Create requirements table

  1. New Tables
    - `requirements`
      - `id` (uuid, primary key) - Unique identifier for each requirement submission
      - `name` (text) - Customer name
      - `email` (text) - Customer email address
      - `phone` (text) - Customer phone number
      - `requirement` (text) - Detailed requirement description
      - `created_at` (timestamptz) - Timestamp when the requirement was submitted
  
  2. Security
    - Enable RLS on `requirements` table
    - Add policy for inserting requirements (public access for form submissions)
    - Add policy for authenticated users to read all requirements
*/

CREATE TABLE IF NOT EXISTS requirements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  requirement text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE requirements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit requirements"
  ON requirements
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view requirements"
  ON requirements
  FOR SELECT
  TO authenticated
  USING (true);
