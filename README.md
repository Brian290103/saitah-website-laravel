# 🚀 Saitah Personal Website

A modern, full-featured personal portfolio website built with **Laravel 11** and **React** using **Inertia.js**. This comprehensive platform showcases projects, blogs, services, resume, testimonials, and more with a powerful admin dashboard for content management.

## ✨ Features

### 🎨 Frontend Features
- **🏠 Hero Section** - Dynamic landing page with animations
- **👤 About Section** - Personal introduction and bio
- **💼 Services Showcase** - Display offered services with icons and descriptions
- **📊 Resume Timeline** - Interactive timeline of experience and education
- **🎯 Projects Portfolio** - Categorized project showcase with media
- **📝 Blog System** - Full-featured blog with categories and rich content
- **💬 Testimonials** - Client reviews and testimonials
- **📱 Social Media Links** - Connect across all platforms
- **🌓 Dark Mode Support** - Toggle between light and dark themes
- **📱 Fully Responsive** - Mobile-first design approach

### ⚙️ Admin Dashboard
- **📊 Dashboard Analytics** - Overview of all content and statistics
- **🖼️ Media Management** - Upload and organize images with folder structure
- **📁 Kanban Board** - Project management with drag-and-drop
- **✍️ Rich Text Editor** - Editor.js integration for blog content
- **👥 User Management** - Role-based access control (Laratrust)
- **🎨 Settings Panel** - Customize site settings and metadata
- **📄 Pages Management** - Dynamic page creation and management
- **🔐 Authentication** - Secure login with Laravel Breeze

## 🛠️ Tech Stack

### Backend
- **Laravel 11** - PHP framework
- **Inertia.js** - Modern monolith architecture
- **Laravel Sanctum** - API authentication
- **Laratrust** - Role & permission management
- **UUID** - Primary keys for enhanced security

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful UI components
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons
- **Editor.js** - Block-style rich text editor
- **React Hook Form** - Form validation
- **Zustand** - State management

### Additional Libraries
- **TanStack Table** - Powerful tables
- **Recharts** - Data visualization
- **AOS** - Animate on scroll
- **React DnD** - Drag and drop
- **React Dropzone** - File uploads
- **Yet Another React Lightbox** - Image galleries

## 📦 Installation

### Prerequisites
- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm
- MySQL/PostgreSQL database

### Setup Steps

1. **Clone the repository**
```bash
git clone https://github.com/Brian290103/saitah-website-laravel.git
cd saitah-website-laravel
```

2. **Install PHP dependencies**
```bash
composer install
```

3. **Install Node dependencies**
```bash
npm install
```

4. **Configure environment**
```bash
cp .env.example .env
php artisan key:generate
```

5. **Configure your database** in `.env`
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

6. **Run migrations**
```bash
php artisan migrate
```

7. **Set up roles and permissions**
```bash
php artisan laratrust:setup
php artisan migrate
```

8. **Build assets**
```bash
npm run dev
# or for production
npm run build
```

9. **Start the development server**
```bash
php artisan serve
```

Visit `http://localhost:8000` to see your website! 🎉

## 📁 Project Structure

```
├── app/
│   ├── Http/Controllers/     # Backend logic
│   │   ├── BlogController.php
│   │   ├── ProjectController.php
│   │   ├── ResumeController.php
│   │   └── ...
│   └── Models/               # Database models
│       ├── Blog.php
│       ├── Project.php
│       ├── Service.php
│       └── ...
├── resources/
│   └── js/
│       ├── Pages/            # React pages
│       │   ├── Welcome.jsx   # Landing page
│       │   ├── Blog/         # Blog pages
│       │   ├── Project/      # Project pages
│       │   └── Admin/        # Admin dashboard
│       └── Components/       # Reusable components
├── database/
│   └── migrations/           # Database schema
└── routes/
    └── web.php              # Application routes
```

## 🎯 Key Models

- **Blog** - Blog posts with categories and rich content
- **Project** - Portfolio projects with categories
- **Service** - Services offered
- **Resume** - Timeline entries for experience/education
- **Testimony** - Client testimonials
- **Media** - File management system
- **Social** - Social media links
- **Settings** - Site configuration
- **User** - User authentication and roles

## 🔒 Authentication & Authorization

The application uses Laravel Breeze for authentication and Laratrust for role-based access control. Multiple user roles can be defined with specific permissions for managing different sections of the website.

## 🎨 Customization

- **Themes**: Configure dark/light mode in your components
- **Colors**: Modify Tailwind config in `tailwind.config.js`
- **Settings**: Use the admin panel to update site settings
- **Components**: All UI components use shadcn/ui for easy customization

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

Built with love using:
- [Laravel](https://laravel.com) - The PHP framework
- [React](https://reactjs.org) - The UI library
- [Inertia.js](https://inertiajs.com) - The modern monolith
- [Tailwind CSS](https://tailwindcss.com) - The CSS framework
- [shadcn/ui](https://ui.shadcn.com) - Beautiful components

---

Made with ❤️ for showcasing amazing work!
