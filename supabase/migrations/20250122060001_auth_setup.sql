/*
  # MealMatch Authentication Setup
  
  This migration configures authentication triggers and auto-confirmation.
  
  ## Features
  1. Auto-create profile when user signs up
  2. Auto-confirm user email (no verification needed)
  3. Copy signup metadata (name, role, organization_type) to profile
  
  ## Triggers
  - auto_confirm_user: Sets email_confirmed_at on signup
  - handle_new_user: Creates profile from signup data
*/

-- =====================================================
-- AUTO-CONFIRM USER EMAIL
-- =====================================================

-- Function to auto-confirm user's email on signup
CREATE OR REPLACE FUNCTION auto_confirm_user()
RETURNS trigger AS $$
BEGIN
  -- Auto-confirm the user's email (bypasses email verification)
  NEW.email_confirmed_at = NOW();
  NEW.confirmed_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-confirm all new users
DROP TRIGGER IF EXISTS auto_confirm_user_trigger ON auth.users;

CREATE TRIGGER auto_confirm_user_trigger
  BEFORE INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION auto_confirm_user();

-- =====================================================
-- CREATE PROFILE ON SIGNUP
-- =====================================================

-- Function to create profile with metadata from signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, role, organization_type)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'name', ''),
    COALESCE(new.raw_user_meta_data->>'role', 'donor'),
    COALESCE(new.raw_user_meta_data->>'organization_type', '')
  )
  ON CONFLICT (id) DO UPDATE
  SET 
    email = EXCLUDED.email,
    name = COALESCE(EXCLUDED.name, public.profiles.name),
    role = COALESCE(EXCLUDED.role, public.profiles.role),
    organization_type = COALESCE(EXCLUDED.organization_type, public.profiles.organization_type),
    updated_at = now();
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile after user is created
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW 
  EXECUTE FUNCTION handle_new_user();

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================

DO $$ 
BEGIN
  RAISE NOTICE '✅ Authentication setup complete!';
  RAISE NOTICE '  - Email auto-confirmation enabled';
  RAISE NOTICE '  - Profile auto-creation configured';
  RAISE NOTICE '  - Metadata (name, role, org_type) will be copied from signup';
END $$;
