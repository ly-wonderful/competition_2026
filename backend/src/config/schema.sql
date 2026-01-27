-- Create participants table
CREATE TABLE IF NOT EXISTS participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_name TEXT NOT NULL,
  team_size INTEGER DEFAULT 1,
  leader_name TEXT NOT NULL,
  leader_email TEXT NOT NULL,
  leader_phone TEXT,
  organization TEXT,
  organization_type TEXT,
  specialty TEXT,
  skills TEXT[],
  project_title TEXT,
  project_description TEXT,
  website TEXT,
  agreed_to_terms BOOLEAN DEFAULT false,
  created_date TIMESTAMPTZ DEFAULT NOW(),
  updated_date TIMESTAMPTZ DEFAULT NOW()
);

-- Create index on created_date for faster sorting
CREATE INDEX IF NOT EXISTS idx_participants_created_date ON participants(created_date DESC);

-- Create index on leader_email for faster lookups
CREATE INDEX IF NOT EXISTS idx_participants_email ON participants(leader_email);

-- Enable Row Level Security (RLS)
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for authenticated users
CREATE POLICY "Allow all operations for authenticated users" ON participants
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create policy to allow read access for anonymous users (optional - remove if you want authentication required)
CREATE POLICY "Allow read access for anonymous" ON participants
  FOR SELECT
  USING (true);

-- Create function to automatically update updated_date
CREATE OR REPLACE FUNCTION update_updated_date_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_date = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_date
CREATE TRIGGER update_participants_updated_date 
  BEFORE UPDATE ON participants
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_date_column();
