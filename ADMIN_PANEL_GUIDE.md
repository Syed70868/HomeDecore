# Admin Panel Setup Guide

## 🔐 Access the Admin Panel

**URL:** `http://localhost:3000/admin-agay`

This URL is **NOT** linked anywhere in the frontend UI for maximum security.

## 👤 Login Credentials

To test the admin panel, you need to create admin users in MongoDB or via the API.

### Create Admin User via Database

```javascript
// MongoDB
db.users.insertOne({
  email: 'admin@example.com',
  password: 'hashed_password_here', // Must be bcrypt hashed
  firstName: 'Admin',
  lastName: 'User',
  role: 'superadmin', // or "admin" or "manager"
  isActive: true,
  addresses: [],
  wishlist: [],
  createdAt: new Date(),
  updatedAt: new Date(),
});
```

### User Roles & Permissions

| Role           | Features Available                                   |
| -------------- | ---------------------------------------------------- |
| **superadmin** | All features + User role management                  |
| **admin**      | Users, Products, Inquiries, Customizations CRUD      |
| **manager**    | View inquiries, View customizations, Update statuses |
| **customer**   | Cannot access admin panel                            |

## 📊 Admin Features

### 1. Dashboard (`/admin-agay`)

- Quick stats: Total users, products, inquiries, customizations
- Pending alerts for urgent items
- Recent activity feed

### 2. Users Management (`/admin-agay/users`)

- **View:** List all users with search and filtering
- **Create:** Add new users and assign roles
- **Update:** Edit user info and status
- **Delete:** Remove users from system
- **Search:** By email, name
- **Filter:** By role (customer, manager, admin, superadmin)

### 3. Products Management (`/admin-agay/products`)

- **View:** List products with detailed info
- **Create:** Add new products to catalog
- **Update:** Edit product details and pricing
- **Delete:** Remove products
- **Filters:**
  - Store (Interior/Exterior)
  - Status (Active/Draft/Archived)
  - Search by name

### 4. Inquiries Management (`/admin-agay/inquiries`)

- **View:** List B2B inquiries
- **Update Status:** Move through workflow
- **Add Notes:** Internal admin notes
- **Quote:** Set quoted price
- **Statuses:**
  - pending → contacted → quoted → confirmed → completed
  - Or: cancelled

### 5. Customizations Management (`/admin-agay/customizations`)

- **View:** User customization requests
- **Update Status:** Track through workflow
- **Set Price:** Final pricing for request
- **Set Delivery:** Estimated delivery date
- **Message:** Response to customer
- **Statuses:**
  - pending → reviewing → quoted → approved → in_production → completed

## 🔒 Security Architecture

### Authentication Flow

1. Admin enters credentials at `/admin-agay/login`
2. Credentials verified against database
3. JWT token generated with user role
4. Token stored in HTTP-only, Secure cookie
5. Middleware validates token on each request

### Route Protection

```
Middleware → /admin-agay/* routes
├─ Check token exists
├─ Verify token is valid
├─ Check user role is admin+
└─ Allow/Block access
```

### Role Hierarchy

```
superadmin (highest access)
    ↓
admin
    ↓
manager (limited access)
    ↓
customer (no admin access)
```

## 🛠️ Development

### Update User with Admin Role

```typescript
// Via API
POST /api/admin/users
{
  "email": "newadmin@example.com",
  "password": "securePassword123",
  "firstName": "New",
  "lastName": "Admin",
  "role": "admin"
}

// Or update existing
PUT /api/admin/users/{userId}
{
  "role": "admin"
}
```

### Key API Endpoints

#### Dashboard

- `GET /api/admin/dashboard` - Get stats and recent activity

#### Users

- `GET /api/admin/users?page=1&limit=20` - List users
- `POST /api/admin/users` - Create user
- `GET /api/admin/users/{id}` - Get user
- `PUT /api/admin/users/{id}` - Update user
- `DELETE /api/admin/users/{id}` - Delete user

#### Products

- `GET /api/admin/products?store=interior` - List products
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/{id}` - Update product
- `DELETE /api/admin/products/{id}` - Delete product

#### Inquiries

- `GET /api/admin/inquiries?status=pending` - List inquiries
- `PUT /api/admin/inquiries/{id}` - Update inquiry status

#### Customizations

- `GET /api/admin/customizations?status=pending` - List customizations
- `PUT /api/admin/customizations/{id}` - Update customization

## 📝 Environment Variables

Ensure these are set in `.env.local`:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=production (for secure cookies)
```

## 🎨 UI/UX Features

- **Dark Theme:** Easy on the eyes during extended use
- **Responsive:** Works on desktop, tablet, and mobile
- **Loading States:** Skeleton loaders while fetching
- **Pagination:** Efficient data loading (10, 20, or 50 items per page)
- **Search & Filter:** Quick access to needed information
- **Status Badges:** Color-coded for quick identification
- **Error Alerts:** Clear error messages
- **Confirmation Dialogs:** Prevent accidental deletions

## ⚠️ Important Notes

1. **Hidden URL:** Admin panel at `/admin-agay` is intentionally not linked
2. **Role-Based Access:** Not all users can access all features
3. **Manager Role:** Can view but has limited update permissions
4. **Data Validation:** All inputs are validated server-side
5. **Error Handling:** Clear error messages for troubleshooting
6. **Pagination:** Large datasets are paginated for performance

## 🚀 Future Enhancements

- Image upload for products
- Bulk actions (mass edit/delete)
- Export to CSV/Excel
- Advanced analytics and charts
- Email notifications for inquiries
- Activity logs and audit trail
- Two-factor authentication
- Admin action history
