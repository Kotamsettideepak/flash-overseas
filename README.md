# Flash Overseas - Study Abroad Website

A modern, responsive, and dynamic website for Flash Overseas built with Next.js 16, TypeScript, Tailwind CSS, and MongoDB.

## 🚀 Project Overview

This is a full-stack web application designed for Flash Overseas, an overseas education consultancy. The website features:

- **Modern UI/UX**: Clean, professional, mobile-first design
- **Dynamic Content Management**: Admin panel for content updates
- **SEO Optimized**: Built with SEO best practices
- **High Performance**: Fast-loading pages with optimized assets
- **Secure**: Authentication, form validation, and data protection

## 📋 Features

### Public-Facing Features
- ✅ Responsive home page with hero section
- ✅ Services showcase
- ✅ Study destinations directory
- ✅ Testimonials and success stories
- ✅ Contact forms with email integration
- ✅ WhatsApp integration for quick chat
- ✅ SEO-optimized pages with meta tags

### Admin Panel Features
- ✅ Secure authentication with NextAuth.js
- ✅ Dashboard with analytics
- ✅ Manage services, destinations, and testimonials
- ✅ View and manage inquiries
- ✅ Content management system
- 🔄 Gallery and resource management (planned)
- 🔄 News/blog management (planned)

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Email**: [Nodemailer](https://nodemailer.com/)

## 📦 Installation & Setup

### Prerequisites

- Node.js >= 20.9.0
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository

```bash
cd /Users/docytadmin/Desktop/deepak/flash-overseas
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Update the environment variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/flash-overseas
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/flash-overseas

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-min-32-characters-long

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@flashoverseas.com
EMAIL_TO=admin@flashoverseas.com

# Admin Credentials (Initial Setup)
ADMIN_EMAIL=admin@flashoverseas.com
ADMIN_PASSWORD=Admin@123456

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# WhatsApp Integration
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
NEXT_PUBLIC_WHATSAPP_MESSAGE=Hi, I would like to know more about your services

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Flash Overseas
```

### 4. Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Make sure MongoDB is running locally
mongod
```

**Option B: MongoDB Atlas**
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Update `MONGODB_URI` in `.env.local`

### 5. Create Initial Admin User

Create a script to add the first admin user:

```bash
# You can create a user manually in MongoDB or via the application
# See scripts/create-admin.ts for reference
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
flash-overseas/
├── app/                      # Next.js App Router
│   ├── (routes)/            # Public routes
│   ├── admin/               # Admin panel pages
│   ├── api/                 # API routes
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── providers.tsx        # Context providers
├── components/              # React components
│   ├── ui/                  # UI components (Button, Input, etc.)
│   ├── layout/              # Layout components (Header, Footer)
│   ├── sections/            # Page sections
│   └── forms/               # Form components
├── lib/                     # Utility functions
│   ├── auth/                # Authentication config
│   ├── db/                  # Database connection
│   ├── utils/               # Helper functions
│   └── validations/         # Zod schemas
├── models/                  # Mongoose models
│   ├── User.ts
│   ├── Service.ts
│   ├── Destination.ts
│   ├── Testimonial.ts
│   └── Inquiry.ts
├── types/                   # TypeScript types
│   └── index.ts
├── public/                  # Static assets
│   ├── images/
│   └── uploads/
├── .env.local.example       # Environment variables template
├── next.config.mjs          # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## 🔐 Admin Access

### Default Admin Credentials
- **URL**: http://localhost:3000/admin/login
- **Email**: Use the email from `ADMIN_EMAIL` in `.env.local`
- **Password**: Use the password from `ADMIN_PASSWORD` in `.env.local`

**Important**: Change these credentials after first login!

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
# Or use Vercel CLI
npm install -g vercel
vercel
```

### Deploy to Other Platforms

The application can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- Render
- AWS
- DigitalOcean

## 📝 Development Guidelines

### Adding New Pages

1. Create a new file in `app/(routes)/your-page/page.tsx`
2. Add the route to navigation in `components/layout/Header.tsx`

### Adding New API Routes

1. Create a route file in `app/api/your-route/route.ts`
2. Implement GET, POST, PUT, DELETE as needed
3. Add validation schemas in `lib/validations/schemas.ts`

### Adding New Models

1. Define TypeScript interface in `types/index.ts`
2. Create Mongoose schema in `models/YourModel.ts`
3. Export and use in API routes

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow mobile-first approach
- Use custom colors from theme (primary, secondary)
- Maintain consistent spacing and typography

## 🧪 Scripts

```bash
# Development
npm run dev           # Start development server

# Production
npm run build         # Build for production
npm run start         # Start production server

# Code Quality
npm run lint          # Run ESLint
```

## 📧 Email Configuration

### Using Gmail

1. Enable 2-factor authentication in your Google account
2. Generate an App Password
3. Use the App Password in `EMAIL_PASSWORD`

### Using Other SMTP Providers

Update the email configuration in `.env.local`:
- SendGrid
- Mailgun
- AWS SES
- Custom SMTP server

## 🔒 Security Best Practices

- ✅ Environment variables for sensitive data
- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Input validation with Zod
- ✅ CSRF protection (NextAuth.js)
- ✅ Rate limiting (implement in production)
- ✅ XSS protection
- ✅ SQL injection prevention (NoSQL with Mongoose)

## 📈 Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting with dynamic imports
- ✅ Font optimization with next/font
- ✅ API route caching
- ✅ Database query optimization
- ✅ Compression enabled

## 🐛 Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
mongod --version

# For MongoDB Atlas, verify:
# - IP whitelist (allow all: 0.0.0.0/0)
# - Database user credentials
# - Connection string format
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Environment Variables Not Working

- Restart the development server after changing `.env.local`
- Verify variable names (must start with `NEXT_PUBLIC_` for client-side access)

## 📞 Support & Documentation

- **Project**: Flash Overseas Website
- **Timeline**: Oct 15, 2025 - Nov 25, 2025
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **MongoDB Docs**: https://docs.mongodb.com/

## 📄 License

This project is proprietary and confidential. © 2025 Flash Overseas. All rights reserved.

## ✅ Checklist for Deployment

- [ ] Update environment variables for production
- [ ] Change default admin credentials
- [ ] Set up MongoDB Atlas (production database)
- [ ] Configure email service (SMTP)
- [ ] Add Google Analytics ID
- [ ] Test all forms and API endpoints
- [ ] Set up domain and SSL certificate
- [ ] Configure WhatsApp number
- [ ] Add real content (services, destinations, testimonials)
- [ ] Test on multiple devices and browsers
- [ ] Set up monitoring and error tracking
- [ ] Create backup strategy for database

## 🎯 Next Steps

1. **Week 1-2**: Content population and review
2. **Week 3**: Testing and bug fixes
3. **Week 4**: Client training and handover
4. **Week 5**: Go live and post-launch support

---

**Built with ❤️ for Flash Overseas**
