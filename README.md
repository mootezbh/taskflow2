# TaskFlow

A modern, beautiful Kanban board application built with Next.js 16, TypeScript, and Prisma. Organize your work, amplify your productivity with drag-and-drop task management.


## ✨ Features

- 🎯 **Kanban Boards** - Organize tasks into customizable panels and visualize your workflow
- 🎨 **Beautiful UI** - Modern design with smooth animations using Framer Motion
- 🖱️ **Drag & Drop** - Effortlessly move tasks between panels with intuitive interactions
- 🔐 **Authentication** - Secure user authentication with JWT tokens
- 🌓 **Dark Mode** - Full dark mode support with next-themes
- 📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Optimistic Updates** - Instant UI feedback for smooth user experience
- 🎭 **Animated Landing Page** - Eye-catching hero section with gradient backgrounds

## 🚀 Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **React Beautiful DnD** - Drag and drop functionality
- **Radix UI** - Accessible component primitives
- **Tanstack Query** - Data fetching and state management

### Backend

- **Prisma** - Type-safe database ORM
- **PostgreSQL** - Primary database (via Neon serverless)
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Zod** - Schema validation

### UI Components

- **shadcn/ui** - Re-usable component library
- **Lucide React** - Beautiful icon set
- **Sonner** - Toast notifications
- **Next Themes** - Dark mode support

## 📦 Installation

### Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database (or Neon serverless account)

### Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/mootezbh/taskflow2
   cd taskflow2
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/taskflow"
   
   # JWT Secret (generate with: openssl rand -base64 32)
   JWT_SECRET="your-secret-key-here"
   ```

4. **Initialize the database**

   ```bash
   pnpm db:push
   ```

5. **Run the development server**

   ```bash
   pnpm dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Schema

The application uses Prisma with the following models:

- **User** - User accounts with email/password authentication
- **Board** - Kanban boards owned by users
- **Panel** - Columns within boards (e.g., To Do, In Progress, Done)
- **Task** - Individual tasks within panels

### Run Prisma Studio

To explore your database visually:

```bash
pnpm db:studio
```

## 📝 Available Scripts

```bash
# Development
pnpm dev              # Start dev server on localhost:3000

# Database
pnpm db:push          # Push schema changes to database
pnpm db:studio        # Open Prisma Studio

# Build & Deploy
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
```

## 🎯 Project Structure

```text
taskflow/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── boards/        # Board CRUD operations
│   │   ├── panels/        # Panel management
│   │   └── tasks/         # Task operations & drag-drop
│   ├── auth/              # Auth pages (login/signup)
│   ├── dashboard/         # Dashboard & board views
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── auth/              # Auth forms
│   ├── dashboard/         # Dashboard components
│   ├── kanban/            # Kanban board components
│   ├── landing/           # Landing page sections
│   └── ui/                # Reusable UI components
├── lib/                   # Utilities & configs
│   ├── auth.ts            # Auth helpers
│   ├── auth-context.tsx   # Auth context provider
│   ├── auth-middleware.ts # API auth middleware
│   ├── db.ts              # Prisma client
│   └── utils.ts           # Helper functions
├── prisma/
│   └── schema.prisma      # Database schema
└── public/                # Static assets
```

## 🔑 Key Features Explained

### Authentication

- JWT-based authentication stored in HTTP-only cookies
- Protected API routes with middleware
- Client-side auth context for user state management

### Drag & Drop

- Powered by `react-beautiful-dnd`
- Optimistic UI updates for instant feedback
- Background API sync with automatic revert on failure
- Smooth animations and visual indicators

### Boards & Tasks

- Multi-board support per user
- Customizable panels within each board
- Rich task details with descriptions
- Automatic position management

### UI/UX

- Confirmation dialogs for destructive actions
- Toast notifications for user feedback
- Loading states and error handling
- Responsive design for all screen sizes

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

Vercel will automatically:

- Build your Next.js app
- Set up serverless functions for API routes
- Enable incremental static regeneration

### Database Setup

For production, use:

- **Neon** - Serverless PostgreSQL (recommended)
- **Supabase** - Open-source Firebase alternative
- **PlanetScale** - MySQL-compatible serverless database
- **Railway** - Simple database hosting


## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful component library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
