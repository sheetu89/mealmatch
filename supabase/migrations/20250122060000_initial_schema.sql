/*
  # MealMatch Database Schema - Initial Setup
  
  This migration creates the complete database schema for MealMatch platform.
  
  ## Tables
  1. profiles - User profiles (donor, recipient, volunteer)
  2. donations - Food donation listings with claiming system
  
  ## Storage
  - donation-images bucket for food photos
  
  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Policies for authenticated users
  - Storage policies for image uploads
*/

-- =====================================================
-- PROFILES TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  name text,
  role text CHECK (role IN ('donor', 'recipient', 'volunteer')) NOT NULL DEFAULT 'donor',
  organization_type text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- =====================================================
-- DONATIONS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id uuid REFERENCES profiles(id) NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  pin_code text NOT NULL,
  food_description text NOT NULL,
  quantity text NOT NULL,
  expiry_time timestamptz NOT NULL,
  pickup_instructions text,
  images text[],
  status text NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'claimed', 'completed')),
  claimed_by uuid REFERENCES profiles(id),
  claimed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

-- Donations Policies

-- SELECT: Anyone can view available donations (including anonymous users)
CREATE POLICY "Anyone can view available donations"
  ON donations
  FOR SELECT
  TO anon, authenticated
  USING (status = 'available');

-- SELECT: Authenticated users can view their own donations (as donor or recipient)
CREATE POLICY "Users can view their own donations"
  ON donations
  FOR SELECT
  TO authenticated
  USING (
    donor_id = auth.uid() OR
    claimed_by = auth.uid()
  );

-- INSERT: Donors can create donations
CREATE POLICY "Donors can create donations"
  ON donations
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = donor_id);

-- UPDATE: Donors can update their own donations
CREATE POLICY "Donors can update their own donations"
  ON donations
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = donor_id)
  WITH CHECK (auth.uid() = donor_id);

-- UPDATE: Recipients can claim available donations (but not their own)
CREATE POLICY "Users can claim available donations"
  ON donations
  FOR UPDATE
  TO authenticated
  USING (
    status = 'available' AND
    claimed_by IS NULL AND
    auth.uid() != donor_id
  )
  WITH CHECK (
    status = 'claimed' AND
    claimed_by = auth.uid() AND
    auth.uid() != donor_id
  );

-- =====================================================
-- STORAGE BUCKET
-- =====================================================

-- Create storage bucket for donation images (public for easy viewing)
INSERT INTO storage.buckets (id, name, public)
VALUES ('donation-images', 'donation-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage Policies

-- Upload policy
CREATE POLICY "Authenticated users can upload images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'donation-images' AND
  auth.role() = 'authenticated'
);

-- View policy - Allow anyone to view donation images
CREATE POLICY "Anyone can view donation images"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (bucket_id = 'donation-images');

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================

DO $$ 
BEGIN
  RAISE NOTICE '✅ Initial schema created successfully!';
  RAISE NOTICE '  - profiles table with RLS policies';
  RAISE NOTICE '  - donations table with claiming system';
  RAISE NOTICE '  - donation-images storage bucket';
END $$;
