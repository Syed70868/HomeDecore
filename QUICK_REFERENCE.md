# Admin Panel Quick Reference Card

## 🚀 Quick Start

| Action    | Details                              |
| --------- | ------------------------------------ |
| **URL**   | `http://localhost:3000/admin-agay`   |
| **Login** | Email + Password authentication      |
| **Token** | HTTP-only cookie (7-day expiry)      |
| **Roles** | superadmin, admin, manager, customer |

---

## 🗂️ Navigation Menu

```
┌─────────────────────────────┐
│     Admin Panel             │
├─────────────────────────────┤
│ 📊 Dashboard                │
│ 👥 Users                    │
│ 📦 Products                 │
│ 💬 Inquiries                │
│ ✨ Customizations           │
│                             │
│ [Logout]                    │
└─────────────────────────────┘
```

---

## 📊 Dashboard

**Displays:**

- Total users: 🧑‍💼
- Total products: 📦
- Total inquiries: 💬
- Total customizations: ✨
- Pending alerts
- Recent activity (10 items)

---

## 👥 Users Management

**URL:** `/admin-agay/users`
**Access:** Superadmin, Admin

```
Actions: Create | Edit | Delete
Search: By email, name
Filter: By role
Pagination: 10/20/50 per page
```

**Fields:**

- Email
- Name (First & Last)
- Phone
- Role (4 options)
- Status (Active/Inactive)
- Created Date

---

## 📦 Products Management

**URL:** `/admin-agay/products`
**Access:** Superadmin, Admin

```
Actions: Create | Edit | Delete
Search: By product name
Filters: Store (2) | Status (3)
Pagination: 10/20/50 per page
```

**Stores:** Interior | Exterior
**Statuses:** Active | Draft | Archived

---

## 💬 Inquiries Management

**URL:** `/admin-agay/inquiries`
**Access:** Superadmin, Admin, Manager

```
Actions: View | Update Status | Add Notes | Quote
Filter: By status
Pagination: 10/20/50 per page
```

**Workflow:**

```
pending → contacted → quoted → confirmed → completed
                            ↓
                       cancelled
```

---

## ✨ Customizations Management

**URL:** `/admin-agay/customizations`
**Access:** Superadmin, Admin, Manager

```
Actions: View | Update Status | Set Price | Message
Filter: By status
Pagination: 10/20/50 per page
```

**Workflow:**

```
pending → reviewing → quoted → approved → in_production → completed
```

---

## 🔐 Role Permissions

### Superadmin

✅ All features
✅ User role management
✅ System settings

### Admin

✅ Users CRUD
✅ Products CRUD
✅ Inquiries management
✅ Customizations management

### Manager

✅ View inquiries
✅ Update inquiry status
✅ View customizations
✅ Update customization status
❌ Cannot create/delete
❌ Cannot manage users

### Customer

❌ No admin access
✅ Frontend features only

---

## 📋 Common Tasks

### Create New Admin User

1. Go to Users page
2. Click "Add User" button
3. Enter email, name, password
4. Select role: "admin"
5. Click "Save"

### Add Product

1. Go to Products page
2. Click "Add Product" button
3. Fill in details (name, price, stock)
4. Select store and status
5. Click "Save"

### Update Inquiry Status

1. Go to Inquiries page
2. Click inquiry row
3. Change status dropdown
4. Add price if quoting
5. Add notes if needed
6. Click "Update Inquiry"

### Set Customization Price

1. Go to Customizations page
2. Click customization row
3. Update status
4. Set final price
5. Add estimated delivery date
6. Write response message
7. Click "Update Customization"

---

## 🔍 Search & Filter

### Users

- **Search:** Email, first name, last name
- **Filter:** Role (4 options)

### Products

- **Search:** Product name
- **Filters:** Store (2), Status (3)

### Inquiries

- **Filter:** Status (6 options)

### Customizations

- **Filter:** Status (6 options)

---

## 📊 Pagination

**Available Limits:**

- 10 items per page
- 20 items per page
- 50 items per page

**Navigation:**

- Previous / Next buttons
- Item count display
- Total pages shown

---

## ⚠️ Important Actions

| Action          | Impact          | Recovery            |
| --------------- | --------------- | ------------------- |
| Delete User     | Permanent       | Recreate manually   |
| Delete Product  | Permanent       | Recreate manually   |
| Cancel Inquiry  | Sets status     | Can reopen manually |
| Archive Product | Hides from shop | Can reactivate      |

---

## 🎨 UI Elements

### Status Badges

```
🟢 Completed     (Green)
🔵 Confirmed     (Blue)
🟡 Pending       (Amber)
🔴 Cancelled     (Red)
⚪ Draft         (Gray)
🟣 In Production (Purple)
🟦 Quoted        (Cyan)
```

### Data Tables

- Sortable columns (click header)
- Action buttons (edit, delete, view)
- Status indicators
- Creation dates

### Dialogs

- Modal forms for editing
- Confirmation for deletions
- Clear save/cancel buttons
- Required fields marked with \*

---

## ⌨️ Keyboard Shortcuts

| Key      | Action               |
| -------- | -------------------- |
| `Tab`    | Navigate form fields |
| `Enter`  | Submit form          |
| `Esc`    | Close dialog         |
| `Ctrl+F` | Search (browser)     |

---

## 🐛 Troubleshooting

| Issue             | Solution             |
| ----------------- | -------------------- |
| Login fails       | Check email/password |
| Page blank        | Reload browser       |
| Changes not saved | Check for errors     |
| Slow loading      | Check pagination     |
| Cannot edit       | Check user role      |

---

## 📞 Quick Links

- **Guide:** ADMIN_PANEL_GUIDE.md
- **API:** API_DOCUMENTATION.md
- **Checklist:** IMPLEMENTATION_CHECKLIST.md
- **Full Docs:** README_ADMIN.md

---

## 🔒 Security Reminders

✅ Always logout when done
✅ Don't share credentials
✅ Use strong passwords
✅ Verify changes saved
✅ Report suspicious activity
✅ Regular password changes
✅ Keep browser updated

---

**Last Updated:** 2026-05-22
**Version:** 1.0.0
