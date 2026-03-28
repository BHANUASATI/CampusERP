# 🎓 Campus ERP System

<div align="center">

![Campus ERP Logo](https://img.shields.io/badge/Campus-ERP-blue?style=for-the-badge&logo=next.js)
![Next.js](https://img.shields.io/badge/Next.js-14.2.16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.9-38B2AC?style=for-the-badge&logo=tailwind-css)

**A comprehensive Campus Enterprise Resource Planning System built with modern web technologies**

[🚀 Live Demo](#) • [📖 Documentation](#documentation) • [🐛 Report Bug](https://github.com/your-username/campus-erp/issues) • [💡 Feature Request](https://github.com/your-username/campus-erp/issues)

</div>

## 📋 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Quick Start](#-quick-start)
- [📁 Project Structure](#-project-structure)
- [🔧 Configuration](#-configuration)
- [👥 User Roles](#-user-roles)
- [🌐 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## ✨ Features

### 🎯 Core Functionality
- **Multi-Role Authentication** - Admin, Faculty, and Student roles
- **Dashboard Analytics** - Comprehensive insights and metrics
- **Attendance Management** - Track and manage attendance
- **Financial Management** - Fee payments and financial analytics
- **Communication Center** - Seamless communication between users
- **Examination Tools** - Manage exams and grades
- **Doubt Corner** - Interactive Q&A platform

### 🎨 User Experience
- **Responsive Design** - Works seamlessly on all devices
- **Dark/Light Theme** - Toggle between themes
- **Modern UI** - Built with Radix UI and Tailwind CSS
- **Real-time Updates** - Live data synchronization
- **Accessible** - WCAG compliant interface

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 14.2.16](https://nextjs.org/) - React framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe development
- **Styling**: [Tailwind CSS 4.1.9](https://tailwindcss.com/) - Utility-first CSS
- **UI Components**: [Radix UI](https://www.radix-ui.com/) - Accessible components
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful icon set
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes) - Theme management

### Backend & Data
- **Authentication**: Custom auth system with role-based access
- **State Management**: React Context API
- **Form Handling**: React Hook Form with Zod validation
- **Charts**: [Recharts](https://recharts.org/) - Data visualization
- **Analytics**: Vercel Analytics

### Development Tools
- **Package Manager**: npm/pnpm
- **Linting**: ESLint
- **Type Checking**: TypeScript
- **Build Tool**: Next.js

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/campus-erp.git
   cd campus-erp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Default Login Credentials
For testing purposes, you can use the following credentials:

**Admin:**
- Email: `admin@test.com`
- Password: `any password`
- Admin Code: `ADMIN123` (for registration)

**Faculty:**
- Email: `faculty@test.com`
- Password: `any password`

**Student:**
- Email: `student@test.com`
- Password: `any password`

## 📁 Project Structure

```
Campus_ERP/
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin-specific pages
│   │   └── page.tsx       # Admin dashboard page
│   ├── auth/              # Authentication pages
│   │   └── page.tsx       # Login/Register page
│   ├── dashboard/         # Main dashboard
│   │   └── page.tsx       # Role-based dashboard router
│   ├── faculty/           # Faculty-specific pages
│   │   └── page.tsx       # Faculty dashboard page
│   ├── student/           # Student-specific pages
│   │   └── page.tsx       # Student dashboard page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home/landing page
├── components/             # Reusable components
│   ├── admin/             # Admin-specific components
│   │   ├── admin-dashboard.tsx
│   │   ├── admin-sidebar.tsx
│   │   ├── admin-doubt-corner.tsx
│   │   ├── attendance-analytics.tsx
│   │   ├── financial-analytics.tsx
│   │   ├── system-logs.tsx
│   │   └── user-management.tsx
│   ├── dashboards/        # Dashboard components (shared)
│   │   ├── admin-dashboard.tsx
│   │   ├── faculty-dashboard.tsx
│   │   └── student-dashboard.tsx
│   ├── faculty/           # Faculty-specific components
│   ├── layout/            # Layout components
│   │   └── protected-route.tsx
│   ├── providers/         # Context providers
│   │   └── theme-provider.tsx
│   ├── student/           # Student-specific components
│   └── ui/                # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── ... (more UI components)
├── lib/                   # Utility libraries
│   ├── auth.tsx           # Authentication utilities
│   ├── file-utils.ts      # File handling utilities
│   ├── payment-utils.ts   # Payment utilities
│   └── utils.ts           # General utilities
├── hooks/                 # Custom React hooks
│   ├── use-mobile.ts      # Mobile detection hook
│   └── use-toast.ts       # Toast notification hook
├── styles/                # CSS and styling
│   └── globals.css        # Global styles with Tailwind
├── types/                 # TypeScript definitions
├── constants/             # Application constants
├── public/                # Static assets
│   ├── placeholder-logo.png
│   ├── placeholder-logo.svg
│   └── placeholder.jpg
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── next.config.mjs        # Next.js configuration
├── postcss.config.mjs     # PostCSS configuration
└── README.md             # This file
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Database (for future integration)
DATABASE_URL="your_database_url"

# Authentication (for future integration)
NEXTAUTH_SECRET="your_secret_key"
NEXTAUTH_URL="http://localhost:3000"

# API Keys (for future integrations)
API_KEY="your_api_key"

# Other configurations
NODE_ENV="development"
```

**Note:** This project currently uses a mock authentication system for demonstration purposes. Real authentication and database integration can be added easily.

## 🎯 Key Features in Detail

### 🏠 Landing Page
- Modern, responsive design with gradient backgrounds
- Feature showcase for each user role
- Direct navigation to authentication portal
- Mobile-optimized interface

### 🔐 Authentication System
- **Role-based access control** (Admin, Faculty, Student)
- **Unified login/register** interface
- **Form validation** with real-time feedback
- **Password generation** for new registrations
- **Protected routes** with automatic redirection

### 📊 Role-Specific Dashboards

#### Admin Dashboard
- **System Overview**: Total users, revenue, attendance metrics
- **User Management**: Add, edit, remove users
- **Financial Analytics**: Revenue tracking, fee management
- **Attendance Analytics**: Campus-wide attendance insights
- **Doubt Corner Management**: Monitor and resolve student queries
- **System Logs**: Track system activities and errors

#### Faculty Dashboard  
- **Class Management**: Schedule and manage classes
- **Student Analytics**: Performance tracking and insights
- **Attendance Tracking**: Mark and monitor attendance
- **Grade Management**: Input and manage student grades
- **Communication Tools**: Student announcements and messages

#### Student Dashboard
- **Personal Overview**: Academic progress at a glance
- **Course Management**: View enrolled courses and materials
- **Grade Tracking**: Monitor academic performance
- **Attendance Records**: View attendance history
- **Fee Portal**: Track and make payments
- **Doubt Corner**: Ask questions and interact with faculty

### 🎨 UI/UX Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Theme**: Toggle between themes
- **Modern Components**: Built with Radix UI for accessibility
- **Smooth Animations**: Micro-interactions and transitions
- **Real-time Updates**: Live data synchronization
- **Toast Notifications**: Non-intrusive user feedback

## 👥 User Roles

### 🎓 Admin
- Full system access
- User management
- System configuration
- Analytics and reporting
- Financial oversight

### 👨‍🏫 Faculty
- Class management
- Attendance tracking
- Grade management
- Student communication
- Examination tools

### 🎯 Student
- Personal dashboard
- Attendance view
- Grade tracking
- Fee payments
- Doubt corner access

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Configure environment variables (if any)
4. Deploy automatically with zero config

### Netlify
1. Build the project: `npm run build`
2. Deploy the `.next` folder to Netlify
3. Configure redirects for SPA functionality

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Self-Hosted
```bash
# Build for production
npm run build

# Start production server
npm start

# Or use PM2 for process management
pm2 start npm --name "campus-erp" -- start
```

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit

# Build test (checks for compilation errors)
npm run build
```

## 🔮 Future Roadmap

### Phase 1: Backend Integration
- [ ] Real database integration (PostgreSQL/MongoDB)
- [ ] JWT authentication system
- [ ] API endpoint implementation
- [ ] Data persistence

### Phase 2: Advanced Features
- [ ] Real-time notifications (WebSocket)
- [ ] File upload and management
- [ ] Email notifications
- [ ] Mobile app (React Native)

### Phase 3: Enterprise Features
- [ ] Multi-tenancy support
- [ ] Advanced reporting
- [ ] Integration with external systems
- [ ] SSO authentication

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Add tests if applicable**
5. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### 📝 Code Style
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Write meaningful commit messages
- Add comments for complex logic
- Ensure accessibility standards

### � Bug Reports
When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser/Node version

## �📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Accessible UI components
- [Lucide](https://lucide.dev/) - Beautiful icon set
- [Recharts](https://recharts.org/) - Data visualization library

## 📞 Support

If you have any questions or need help, please:

- 📧 Email us at support@campus-erp.com
- 💬 Join our [Discord community](#)
- 🐛 [Report an issue](https://github.com/your-username/campus-erp/issues)
- 📖 Check our [Documentation](#)

## 🌟 Show Your Support

If this project helped you, please consider:

- ⭐ Giving it a star on GitHub
- 🍴 Forking and contributing
- 📢 Sharing with your network
- ☕ Buying us a coffee

---

<div align="center">

**Made with ❤️ by the Campus ERP Team**

[⭐ Star this repo](https://github.com/your-username/campus-erp) • [🍴 Fork this repo](https://github.com/your-username/campus-erp/fork) • [🐛 Report issues](https://github.com/your-username/campus-erp/issues)

</div>
