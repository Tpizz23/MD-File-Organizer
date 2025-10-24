# DocuPulse - MD File Organizer

A Next.js application for organizing and managing markdown documents with AI-powered chat assistance, reminders, and document management features.

## Features

- 📁 **Document Management** - Upload and organize markdown files
- 💬 **AI Chat Assistant** - Get help with your documents
- ⏰ **Reminders System** - Set and manage document reminders
- ⚙️ **Settings Panel** - Configure your preferences
- 📊 **Dashboard Overview** - See your document statistics

## Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in the root directory with your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 2. Database Setup

Run the SQL migration in your Supabase project:

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase/migrations/001_create_auth_tables.sql`
4. Execute the migration

This will create:
- `profiles` table for user information
- `documents` table for document storage
- `reminders` table for reminder management
- `chat_messages` table for chat history
- Row Level Security (RLS) policies
- Triggers for user signup

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000` (or the next available port).

### 5. Sign Up and Test

1. Navigate to the login page
2. Click "Need an account? Sign up"
3. Fill in your details and create an account
4. Check your email for verification (if email confirmation is enabled)
5. Sign in and explore the features!

## Authentication

The application now supports:
- ✅ User sign up with email and password
- ✅ User sign in
- ✅ Email verification (if enabled in Supabase)
- ✅ Password reset functionality
- ✅ Row Level Security for data protection

## Database Schema

### Profiles Table
- `id` - UUID (references auth.users)
- `email` - User's email address
- `full_name` - User's full name
- `avatar_url` - Optional avatar image URL
- `created_at` - Account creation timestamp
- `updated_at` - Last update timestamp

### Documents Table
- `id` - UUID primary key
- `user_id` - References profiles.id
- `title` - Document title
- `content` - Document content
- `file_path` - File storage path
- `file_type` - File type (default: markdown)
- `file_size` - File size in bytes
- `tags` - Array of tags
- `is_public` - Public visibility flag
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Reminders Table
- `id` - UUID primary key
- `user_id` - References profiles.id
- `document_id` - Optional reference to documents.id
- `title` - Reminder title
- `description` - Reminder description
- `due_date` - Due date and time
- `is_completed` - Completion status
- `priority` - Priority level (low, medium, high)
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Chat Messages Table
- `id` - UUID primary key
- `user_id` - References profiles.id
- `document_id` - Optional reference to documents.id
- `message` - Message content
- `is_user_message` - Whether message is from user or AI
- `created_at` - Message timestamp

## Security

- Row Level Security (RLS) is enabled on all tables
- Users can only access their own data
- Secure authentication with Supabase Auth
- Environment variables for sensitive configuration

## Development

The application uses:
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Supabase for backend services
- React Hook Form with Zod validation
- Lucide React for icons
