# STRUCTIFORM Interior Design Website

## Project Overview
STRUCTIFORM is a hybrid interior design and consultancy website with both public-facing content and staff management capabilities.

## Key Features

### Public Website
- Hero section with company logo and featured projects
- Service categories (Living Rooms, Offices, Renovations, Kitchens, etc.)
- Project gallery displaying admin-posted projects
- Client testimonials
- Booking system with email notifications
- AI-powered chatbot for customer service
- Contact page with WhatsApp integration
- Social media links (Instagram, TikTok, WhatsApp)

### Admin Dashboard
- **Performance Dashboard**: System uptime, active users, data usage, security monitoring
- **Analytics & AI**: Task statistics, activity heatmap, AI recommendations
- **Email Dashboard**: Send emails directly, track sent messages
- **Bookings Management**: View, verify, delete customer bookings
- **Projects Management**: Add/delete portfolio projects with images
- **Contact Editor**: Manage company contact info and social media
- **Task Manager**: Enhanced with search, filters, priority levels, dashboard cards
- **Schedule Manager**: Add/edit/delete events with date/time (with 🧭 icon)
- **User Management**: Full profile editing (name, gender, email, phone, position, role)
- **Activity Logs**: Monitor system activities with filtering
- **Notifications**: Create system alerts
- **Backup Center**: Manual/automatic backups with restore
- **Theme Settings**: Light/Dark/System mode, custom colors

### Staff Dashboard
- **All Tasks**: View platform-wide tasks with categories
- **My Assignments**: Personal tasks with submission and status updates
- **My Schedule**: Individual calendar and events
- **My Profile**: View stats and personal information
- **Settings**: Dark mode, notifications, 2FA, password change (admin approval), privacy

## Color Scheme
- Primary: Orange (#ff6b35)
- Secondary: Grey (#4a5568)
- Accent: Orange variant (#f97316)

## Default Admin Account
- Email: admin@structiform.com
- Password: admin123
- **Important**: Change credentials immediately in User Management section

## Technology Stack
- React 18
- TailwindCSS
- Lucide Icons
- Trickle Database (for future data persistence)

## Performance Features
- Lazy loading for data optimization
- Local caching for frequently accessed data
- Real-time activity tracking and monitoring
- Background processing for logs and analytics
- Security monitoring with failed login detection

## Project Status
**Phase 1 Complete**: Public interface with homepage, gallery, and testimonials
**Phase 2 Complete**: Admin dashboard with performance monitoring, analytics, task management, user control
**Phase 3 Complete**: Staff dashboard with task views, profile management, and settings

## Next Steps
- Integrate Trickle Database for data persistence
- Implement real authentication with 2FA support
- Add task approval/rejection workflow
- Enable real-time notifications via WebSockets
- Implement data export and reporting features
- Add biometric login support
- Create help center with FAQs and tutorials
