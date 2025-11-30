# TaskMaster - Scalable Task Management Application

A production-ready task management web application built with React, TypeScript, and Supabase. This project demonstrates modern web development practices, secure authentication, and scalable architecture.

## 🚀 Features

### Authentication & Security
- **JWT-based Authentication**: Secure user authentication using Supabase Auth
- **Password Hashing**: Passwords are automatically hashed using bcrypt via Supabase
- **Protected Routes**: Dashboard and user data are only accessible to authenticated users
- **Row Level Security (RLS)**: Database-level security ensuring users can only access their own data

### Core Functionality
- **User Registration & Login**: Complete authentication flow with validation
- **Profile Management**: Users can view and update their profile information
- **Task CRUD Operations**: Create, read, update, and delete tasks
- **Task Properties**:
  - Title and description
  - Status (Pending, In Progress, Completed)
  - Priority (Low, Medium, High)
  - Due dates
  - Timestamps (created_at, updated_at)

### Dashboard Features
- **Task Statistics**: Real-time overview of total, pending, in-progress, and completed tasks
- **Search Functionality**: Search tasks by title or description
- **Advanced Filtering**: Filter tasks by status and priority
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Intuitive UI/UX**: Clean, modern interface with smooth transitions and loading states

## 🛠 Technology Stack

### Frontend
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe code for better maintainability
- **React Router v6**: Client-side routing with protected routes
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Modern icon library
- **Vite**: Fast build tool and dev server

### Backend & Database
- **Supabase**: Backend-as-a-Service providing:
  - PostgreSQL database
  - Authentication system
  - Row Level Security
  - Real-time capabilities
  - RESTful API

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── ProtectedRoute.tsx   # Route wrapper for authentication
│   ├── TaskCard.tsx         # Task display card
│   ├── TaskModal.tsx        # Task create/edit modal
│   └── ProfileModal.tsx     # User profile editor
├── contexts/           # React contexts
│   └── AuthContext.tsx      # Authentication state management
├── lib/                # Core utilities
│   └── supabase.ts          # Supabase client configuration
├── pages/              # Page components
│   ├── Login.tsx            # Login page
│   ├── Register.tsx         # Registration page
│   └── Dashboard.tsx        # Main dashboard
├── services/           # API service layer
│   └── taskService.ts       # Task CRUD operations
├── App.tsx             # Main app with routing
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🔒 Security Implementation

### Authentication
- JWT tokens stored securely in httpOnly cookies
- Automatic token refresh handled by Supabase
- Session management with automatic logout on expiration

### Database Security
- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Policies enforce authentication requirements
- Foreign key constraints ensure data integrity

### Validation
- Client-side form validation for immediate feedback
- Server-side validation through database constraints
- Input sanitization to prevent injection attacks

## 🎨 UI/UX Highlights

- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Loading States**: Visual feedback during async operations
- **Error Handling**: Clear error messages for better user experience
- **Smooth Transitions**: CSS transitions for interactive elements
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Color-Coded UI**: Intuitive color system for status and priority

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Database Setup**

   The database migration has already been applied with the following tables:
   - `profiles`: User profile information
   - `tasks`: Task management data

   Both tables have Row Level Security (RLS) enabled with appropriate policies.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 📊 Database Schema

### Profiles Table
```sql
- id (uuid, primary key, references auth.users)
- email (text, unique)
- full_name (text)
- avatar_url (text, nullable)
- bio (text, nullable)
- created_at (timestamptz)
- updated_at (timestamptz)
```

### Tasks Table
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key to profiles)
- title (text)
- description (text, nullable)
- status (enum: pending, in_progress, completed)
- priority (enum: low, medium, high)
- due_date (timestamptz, nullable)
- created_at (timestamptz)
- updated_at (timestamptz)
```

## 🔄 API Operations

### Authentication
- `POST /auth/signup`: Register new user
- `POST /auth/signin`: Login user
- `POST /auth/signout`: Logout user

### Tasks
- `GET /tasks`: Fetch all user tasks
- `POST /tasks`: Create new task
- `PATCH /tasks/:id`: Update task
- `DELETE /tasks/:id`: Delete task

All operations are secured with JWT authentication and RLS policies.

## 📈 Scalability Considerations

### Frontend
- **Component Modularity**: Reusable components for easy maintenance
- **State Management**: Centralized auth state with React Context
- **Code Splitting**: Dynamic imports for route-based code splitting
- **Lazy Loading**: Components loaded on demand
- **Optimized Builds**: Production builds with minification and tree-shaking

### Backend
- **Database Indexing**: Indexes on frequently queried columns (user_id, status, priority)
- **Connection Pooling**: Managed by Supabase
- **Horizontal Scaling**: Supabase handles scaling automatically
- **Caching Strategy**: Browser caching for static assets
- **CDN Ready**: Static files can be deployed to CDN

### Future Enhancements
- Implement real-time updates using Supabase subscriptions
- Add pagination for large task lists
- Implement task categories and tags
- Add file attachments to tasks
- Implement team collaboration features
- Add email notifications
- Implement task comments and activity log

## 🧪 Testing Recommendations

### Unit Tests
- Component rendering tests
- Form validation logic
- Service layer functions

### Integration Tests
- Authentication flow
- CRUD operations
- Route navigation

### E2E Tests
- Complete user journeys
- Cross-browser compatibility
- Responsive design testing

## 📝 Code Quality

- **TypeScript**: Full type safety throughout the application
- **ESLint**: Code linting with recommended rules
- **Consistent Formatting**: Organized and readable code structure
- **Error Handling**: Comprehensive error handling and user feedback
- **Documentation**: Well-commented code and clear README

## 🎯 Project Highlights for Interview

1. **Clean Architecture**: Separation of concerns with clear folder structure
2. **Type Safety**: Full TypeScript implementation
3. **Security First**: JWT auth, password hashing, RLS policies
4. **Modern UI/UX**: Responsive, accessible, and beautiful design
5. **Scalable Design**: Modular code, service layer, proper state management
6. **Production Ready**: Build optimizations, error handling, validation
7. **Best Practices**: Following React and TypeScript conventions

## 📞 Support

For questions or issues, please refer to the documentation or create an issue in the repository.

## 📄 License

This project is for educational and interview purposes.
