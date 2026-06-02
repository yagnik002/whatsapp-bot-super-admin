# Super Admin Panel - WhatsApp Bot ERP

## Overview
This is the Super Admin Panel for system administrators/owners to manage all stores, users, and system-wide operations.

## Key Features

### 1. System Dashboard
- **Overview Statistics**
  - Total Stores
  - Total Users
  - Total Revenue
  - System Health Status

- **Key Metrics**
  - Revenue Chart (All Stores)
  - Active Stores
  - New Registrations (Weekly)
  - System Uptime

### 2. Store Management
- View all registered stores
- Store details and statistics
- Enable/disable stores
- Manage store subscriptions
- View store activity
- Store performance metrics

### 3. User Management
- View all system users
- Add/edit/delete users
- Manage user roles and permissions
- View user activity logs
- Reset user passwords
- View user analytics

### 4. Financial Management
- View all transactions across stores
- Revenue reports
- Payment tracking
- Subscription management
- Invoice management system-wide
- Tax reports

### 5. System Monitoring
- System performance metrics
- API usage statistics
- Error logs and monitoring
- Database health check
- Server status

### 6. Settings & Configuration
- System settings
- Email configuration
- Payment gateway settings
- API configuration
- Notification settings
- Security settings

### 7. Reports & Analytics
- System-wide reports
- Revenue analytics
- Store performance reports
- User analytics
- Growth metrics
- Export capabilities

## Installation

```bash
cd whatsappbot-super-admin
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── AdminNavigation.jsx
│   ├── AdminSidebar.jsx
│   ├── Dashboard/
│   ├── Stores/
│   ├── Users/
│   ├── Transactions/
│   ├── Reports/
│   ├── Monitoring/
│   └── Settings/
├── pages/
├── services/
│   └── api.js
├── styles/
├── App.jsx
└── main.jsx
```

## Key Pages

- `/admin/dashboard` - System dashboard
- `/admin/stores` - Store management
- `/admin/users` - User management
- `/admin/transactions` - Transaction management
- `/admin/reports` - Reports and analytics
- `/admin/monitoring` - System monitoring
- `/admin/settings` - System settings

## API Integration

All API calls are made to the backend:
- Base URL: `http://localhost:5000/api`
- Authentication: JWT token with admin privileges

## User Roles

- **Super Admin**: Full access to all system features
- **Admin**: Access to most features except system settings
- **Moderator**: Limited access for support and monitoring

## Security Considerations

- All super admin actions are logged
- Sensitive operations require additional verification
- Regular security audits recommended
- API rate limiting should be implemented
- Two-factor authentication recommended for super admin accounts
