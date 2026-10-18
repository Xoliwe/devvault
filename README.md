# DevVault

**DevVault** is an in-development, full-stack cloud file manager built to help users securely store, organize, find, and retrieve their files through a personal dashboard.

> **Project status:** Work in progress. Core authentication and file operations are functional; folder isolation and additional features are still being refined. This README describes implemented features separately from planned work.

## Features

### Implemented
- Email-based sign-up, sign-in, and sign-out using Supabase Auth.
- Authenticated dashboard with user records synchronized to PostgreSQL.
- Upload files to a private Supabase Storage bucket and save file metadata with Prisma.
- View files with type icons, file sizes, and upload dates.
- Search filenames and sort by name, size, or upload date.
- Download files through short-lived signed URLs.
- Delete files from storage and the database.
- Create folders, list them, and navigate to individual folder pages.
- Upload files with an optional folder association.

### In progress / planned
- Resolve a folder-listing issue where files may appear in multiple folder views.
- Move existing files between folders; rename and delete folders.
- Improve loading, error, and empty states, mobile responsiveness, and navigation.
- Review database and Storage authorization policies and test cross-user isolation.
- Production deployment and end-to-end testing.

> Sidebar items such as **Starred**, **Shared**, and **Settings** are not yet complete features.

## Tech stack

| Layer | Technology |
| --- | --- |
| Application | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS, UI components, Lucide icons |
| Authentication | Supabase Auth |
| File storage | Supabase Storage |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma 7 with PostgreSQL driver adapter |
| Version control | Git and GitHub |

## Architecture

```text
Browser (Next.js UI)
  |-- Supabase Auth (sessions)
  |-- Supabase Storage (file objects)
  `-- Next.js server actions / server components
        `-- Prisma ORM
              `-- PostgreSQL (users, files, folders)
```

The database stores file metadata and folder relationships; file contents are stored in Supabase Storage. Server actions authenticate the user and check ownership before database operations such as downloading or deleting file records.

## Local setup

### Prerequisites
- Node.js and npm compatible with your Next.js version
- A Supabase project with PostgreSQL and a **private** Storage bucket named `files`
- Appropriate Supabase Storage policies for your upload/download/delete flow

### Installation

```bash
git clone <YOUR_REPOSITORY_URL>
cd devvault
npm install
```

Create `.env.local` in the project root for the public Supabase client configuration, and keep the database connection string in a local environment file loaded by Prisma (for example `.env`). Use the variable names expected by your existing Supabase client and Prisma configuration:

```dotenv
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

```dotenv
# .env (server-side only)
DATABASE_URL=YOUR_POSTGRES_CONNECTION_STRING
```

**Never commit `.env`, `.env.local`, database passwords, service-role keys, or other secrets.** Check that these files are excluded in `.gitignore` before pushing.

Set up the Prisma client and synchronize the database schema:

```bash
npx prisma generate
npx prisma db push
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) (sign in if prompted).

**Database setup note:** `prisma db push` synchronizes schema structure but does not reproduce RLS policies configured manually in the Supabase dashboard. Configure and verify database RLS and Storage policies separately. The application currently uses server-side Prisma access, so security also depends on correct ownership checks in server actions.

## Data model

- **User:** Authenticated account identity and associated files/folders.
- **File:** Name, size, MIME type, Storage object path, owner, optional folder, and creation timestamp.
- **Folder:** Folder name, owner, creation timestamp, and related files.

## Current limitations

Folder-specific file listing is being debugged; do not treat folder separation as fully verified yet. The application has not undergone a complete production security review. Database RLS has been enabled for application tables, but the full set of access policies and their interaction with Prisma and Storage still need verification.

## Roadmap

- [x] Authentication and protected dashboard
- [x] File upload, listing, download, and deletion
- [x] File search, sorting, and type icons
- [x] Folder creation and navigation
- [ ] Fix folder isolation issue
- [ ] Move files between folders
- [ ] Folder rename/delete operations
- [ ] UI and accessibility polish
- [ ] Security and end-to-end testing
- [ ] Deployment and demo screenshots

## Screenshots

### Dashboard

The dashboard shows folders, file search and sorting, upload controls, and file download/delete actions. The folder creation form is open in this screenshot.

![DevVault dashboard](public/screenshots/dashboard.png)

Additional login and folder-detail screenshots will be added after those views are ready for presentation.

## Development

This is an ongoing personal portfolio project. Features are developed and tested incrementally using Git feature branches.

## License

No license has been selected yet.
