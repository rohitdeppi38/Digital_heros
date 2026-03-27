-- Initial Schema for Digital Heroes

-- 1. Charities Table
CREATE TABLE charities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  website_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Profiles Table (Linked to Auth)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  subscription_status TEXT DEFAULT 'inactive', -- active, inactive, lapsed
  plan_type TEXT, -- monthly, yearly
  charity_id UUID REFERENCES charities(id),
  charity_percentage NUMERIC DEFAULT 10,
  total_winnings NUMERIC DEFAULT 0,
  payout_status TEXT DEFAULT 'none',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Scores Table (Rolling 5 scores)
CREATE TABLE scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  score INTEGER CHECK (score >= 1 AND score <= 45) NOT NULL,
  score_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Draws Table
CREATE TABLE draws (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draw_date DATE NOT NULL,
  winning_numbers INTEGER[] NOT NULL,
  status TEXT DEFAULT 'simulated', -- simulated, published
  jackpot_pool NUMERIC DEFAULT 0,
  four_match_pool NUMERIC DEFAULT 0,
  three_match_pool NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Winners Table
CREATE TABLE winners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draw_id UUID REFERENCES draws(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  match_tier INTEGER NOT NULL, -- 5, 4, 3
  prize_amount NUMERIC NOT NULL,
  proof_url TEXT,
  status TEXT DEFAULT 'pending', -- pending, approved, rejected, paid
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS Policies (Row Level Security)
ALTER TABLE charities ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;

-- Charities: Everyone can view
CREATE POLICY "Public Charities access" ON charities FOR SELECT USING (true);

-- Profiles: Users can view/edit their own
CREATE POLICY "User Profile access" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "User Profile update" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Scores: Users can manage their own
CREATE POLICY "User Scores access" ON scores FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "User Scores insert" ON scores FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "User Scores delete" ON scores FOR DELETE USING (auth.uid() = user_id);

-- Winners: Users can see their own winnings
CREATE POLICY "User Winners access" ON winners FOR SELECT USING (auth.uid() = user_id);

-- Admin Policies (Simplified for local setup, usually tied to a custom claim or specific email)
CREATE POLICY "Admin full access" ON charities FOR ALL USING (auth.jwt() ->> 'email' = 'admin@digitalheroes.com');
CREATE POLICY "Admin full access profiles" ON profiles FOR ALL USING (auth.jwt() ->> 'email' = 'admin@digitalheroes.com');
-- ... more admin policies as needed ...
