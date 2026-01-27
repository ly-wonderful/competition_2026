# Supabase Database Setup

This guide will help you set up the Supabase database for the DFW AI Startup Competition backend.

## Steps to Set Up Supabase

### 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in the project details:
   - **Name**: dfw-ai-competition (or your preferred name)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to your location
5. Click "Create new project"

### 2. Get Your API Credentials

1. Once your project is created, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon/public key** (the `anon` key under "Project API keys")

### 3. Create the Database Table

1. In your Supabase project dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy the entire contents of `schema.sql` and paste it into the SQL editor
4. Click "Run" to execute the SQL
5. Verify the table was created by going to **Table Editor** - you should see the `participants` table

### 4. Configure Backend Environment Variables

1. In the backend folder, create a `.env` file (copy from `.env.example`)
2. Add your Supabase credentials:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Supabase Configuration
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Test the Connection

Start your backend server:
```bash
cd backend
npm run dev
```

Test the API:
```bash
# Test health endpoint
curl http://localhost:3001/api/health

# Test participants list (should return empty array)
curl http://localhost:3001/api/entities/participant
```

## Database Schema

The `participants` table includes:

- **id**: UUID primary key (auto-generated)
- **team_name**: Team name
- **team_size**: Number of team members
- **leader_name**: Team leader's name
- **leader_email**: Team leader's email
- **leader_phone**: Team leader's phone (optional)
- **organization**: Organization name
- **organization_type**: Type of organization (startup, university, etc.)
- **specialty**: AI specialty area
- **skills**: Array of skills
- **project_title**: Project title
- **project_description**: Project description
- **website**: Team/project website (optional)
- **agreed_to_terms**: Terms agreement flag
- **created_date**: Timestamp when created
- **updated_date**: Timestamp when last updated

## Security

- Row Level Security (RLS) is enabled
- Authenticated users can perform all operations
- Anonymous users can read data (optional - can be removed)
- The table automatically updates the `updated_date` field on any update

## Optional: Enable Authentication

If you want to add user authentication:

1. Go to **Authentication** > **Settings** in Supabase
2. Enable email authentication or social providers
3. Update the auth controller to use proper authentication flows
4. Modify RLS policies to restrict access based on user roles

## Troubleshooting

- **Connection Error**: Verify your SUPABASE_URL and SUPABASE_ANON_KEY are correct
- **Permission Denied**: Check RLS policies in Supabase dashboard
- **Table Not Found**: Make sure you ran the schema.sql script
