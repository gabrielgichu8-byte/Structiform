# STRUCTIFORM Website Usage Guide

## Public Website Features

### 1. Homepage (index.html)
- Browse interior design services and portfolio
- View featured projects in different categories
- Read client testimonials
- Access booking system and live chat

### 2. Book a Service
- Click "Book Service" button in header or hero section
- Fill in your details (name, email, phone starting with +254)
- Select service from dropdown menu
- Submit to receive confirmation via WhatsApp/call

### 3. AI Chatbot
- Click the chat icon (bottom right)
- Ask about services, pricing, or general inquiries
- Get instant AI-powered responses

### 4. View Projects
- Click "Projects" in navigation
- Browse completed projects posted by admin
- Filter by category

### 5. Contact Information
- Click "Contact" in navigation
- View address, phone, email, social media links
- Click phone number to open WhatsApp directly

## Admin Dashboard Features

### Login Credentials
- Admin: admin@structiform.com / admin123
- Staff: staff@structiform.com / staff123

### 1. Performance Dashboard
- Monitor system uptime, active users, data usage
- View security alerts and failed login attempts
- Quick system maintenance tools

### 2. Analytics & AI
- View task statistics and completion rates
- Activity heatmap showing busiest times
- AI-powered recommendations for optimization

### 3. Email Dashboard
- Compose and send emails directly
- View sent email history
- Track all communications

### 4. Bookings Management
- View all customer bookings
- Verify bookings (mark as confirmed)
- Delete spam or duplicate bookings
- Contact customers via phone/email

### 5. Projects Management
- Add new projects with title, description, category, image URL
- Delete existing projects
- Projects appear on public Projects page

### 6. Contact Info Editor
- Update company address, phone, email
- Add/edit social media links (WhatsApp, Instagram, TikTok)
- Changes reflect immediately on Contact page

### 7. Task Manager
- View dashboard with Total/Pending/In Progress/Completed tasks
- Search and filter tasks by status
- Create new tasks with priority levels
- Assign tasks to team members
- Edit or delete existing tasks

### 8. Schedule Manager 🧭
- View all scheduled events
- Add new events with date and time
- Edit existing schedule items
- Delete past or cancelled events

### 9. User Management
- Add new staff members with full details:
  - First name, middle name, surname
  - Gender selection
  - Email and phone (+254 format)
  - Work position and role (Admin/Staff)
  - Password creation
- Edit user profiles
- Admin can reset any user's password

### 10. Activity Logs
- Monitor all system activities
- Filter by activity type (auth, task, system, edit)
- Export logs for audit purposes
- Track user actions with timestamps

### 11. Notifications
- Create system-wide alerts
- Manage notification types (info, warning)
- Send important updates to staff

### 12. Backup Center
- View backup history
- Create manual backups
- Restore from previous backups
- Monitor storage usage

### 13. Theme Settings
- Switch between Light/Dark/System theme
- Customize primary color
- Apply changes across entire admin panel

## Staff Dashboard Features

### 1. All Tasks
- View all platform-wide tasks
- See task assignments and status
- Browse by category

### 2. My Assignments
- View personal task list
- Submit updates on assigned work
- Track due dates and priorities
- Update task status

### 3. My Schedule
- View personal calendar
- See upcoming meetings and deadlines
- Track event locations

### 4. My Profile
- View profile information
- See completed tasks statistics
- Edit personal details (managed by admin)

### 5. Settings
- Toggle dark mode
- Manage notification preferences
- Enable two-factor authentication
- Change password (requires admin approval)
- Clear cache and download personal data

## Database Structure
All data is stored using Trickle Database (JavaScript-based):
- bookings: Customer service requests
- projects: Portfolio items
- contact_info: Company contact details
- users: Staff and admin accounts
- email: Sent email history
- tasks: Work assignments
- events: Schedule items