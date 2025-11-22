-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create workouts table
CREATE TABLE public.workouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  duration INTEGER NOT NULL,
  difficulty TEXT NOT NULL,
  calories INTEGER NOT NULL,
  image_url TEXT,
  exercises JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on workouts
ALTER TABLE public.workouts ENABLE ROW LEVEL SECURITY;

-- Workouts policies (public read, admin write)
CREATE POLICY "Anyone can view workouts"
  ON public.workouts FOR SELECT
  USING (true);

-- Create user_workouts table for tracking completed workouts
CREATE TABLE public.user_workouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  workout_id UUID NOT NULL REFERENCES public.workouts(id) ON DELETE CASCADE,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  duration INTEGER,
  calories_burned INTEGER
);

-- Enable RLS on user_workouts
ALTER TABLE public.user_workouts ENABLE ROW LEVEL SECURITY;

-- User workouts policies
CREATE POLICY "Users can view their own workout history"
  ON public.user_workouts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own workout records"
  ON public.user_workouts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own workout records"
  ON public.user_workouts FOR DELETE
  USING (auth.uid() = user_id);

-- Create function to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Trigger for profiles updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample workouts
INSERT INTO public.workouts (name, description, category, duration, difficulty, calories, image_url) VALUES
  ('Morning HIIT', 'High-intensity interval training to kickstart your day', 'HIIT', 20, 'Intermediate', 250, ''),
  ('Yoga Flow', 'Relaxing yoga sequence for flexibility and mindfulness', 'Yoga', 30, 'Beginner', 120, ''),
  ('Strength Training', 'Full-body strength workout with weights', 'Strength', 45, 'Advanced', 400, ''),
  ('Cardio Blast', 'Heart-pumping cardio session', 'Cardio', 25, 'Intermediate', 300, ''),
  ('Core Power', 'Intense core and abs workout', 'Core', 15, 'Intermediate', 150, ''),
  ('Recovery Stretch', 'Gentle stretching for muscle recovery', 'Flexibility', 20, 'Beginner', 80, '');