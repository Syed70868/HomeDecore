# Admin Panel API Documentation

## Base URL

```
http://localhost:3000/api/admin
```

## Authentication

All endpoints require a valid JWT token in the `auth-token` cookie.

### Get Session Token

```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "user": {
    "id": "user_id",
    "email": "admin@example.com",
    "firstName": "Admin",
    "lastName": "User",
    "role": "admin"
  }
}
```

### Verify Current Session

```http
GET /auth/me

Response: 200 OK
{
  "user": {
    "id": "user_id",
    "email": "admin@example.com",
    "firstName": "Admin",
    "lastName": "User",
    "role": "admin"
  }
}
```

### Logout

```http
POST /auth/logout

Response: 200 OK
{
  "message": "Logged out successfully"
}
```

## Dashboard

### Get Dashboard Stats

```http
GET /dashboard

Response: 200 OK
{
  "stats": {
    "totalUsers": 150,
    "totalProducts": 45,
    "totalInquiries": 23,
    "totalCustomizations": 12,
    "pendingInquiries": 5,
    "pendingCustomizations": 3
  },
  "recentActivity": {
    "inquiries": [
      {
        "id": "inquiry_id",
        "type": "inquiry",
        "userEmail": "user@example.com",
        "userName": "John Doe",
        "status": "pending",
        "createdAt": "2026-05-22T10:30:00Z"
      }
    ],
    "customizations": [
      {
        "id": "custom_id",
        "type": "customization",
        "userEmail": "user@example.com",
        "userName": "Jane Doe",
        "status": "reviewing",
        "createdAt": "2026-05-22T09:15:00Z"
      }
    ]
  }
}
```

## Users

### List Users

```http
GET /users?page=1&limit=20&role=admin&search=john

Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 20, max: 100)
  - role: string (customer|admin|manager|superadmin) - optional
  - search: string - optional

Response: 200 OK
{
  "users": [
    {
      "_id": "user_id",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "admin",
      "phone": "+1234567890",
      "isActive": true,
      "createdAt": "2026-05-20T10:00:00Z",
      "updatedAt": "2026-05-22T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

### Get Single User

```http
GET /users/{userId}

Response: 200 OK
{
  "_id": "user_id",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "role": "admin",
  "isActive": true,
  "addresses": [],
  "wishlist": [],
  "createdAt": "2026-05-20T10:00:00Z",
  "updatedAt": "2026-05-22T10:00:00Z"
}
```

### Create User

```http
POST /users
Content-Type: application/json
Required Roles: superadmin, admin

{
  "email": "newuser@example.com",
  "password": "securePassword123",
  "firstName": "New",
  "lastName": "User",
  "phone": "+1234567890",
  "role": "customer"
}

Response: 201 Created
{
  "_id": "user_id",
  "email": "newuser@example.com",
  "firstName": "New",
  "lastName": "User",
  "role": "customer",
  "isActive": true,
  "createdAt": "2026-05-22T10:00:00Z"
}
```

### Update User

```http
PUT /users/{userId}
Content-Type: application/json
Required Roles: superadmin, admin

{
  "firstName": "Updated",
  "lastName": "Name",
  "role": "admin",
  "phone": "+9876543210",
  "isActive": false,
  "password": "newPassword123" // optional
}

Response: 200 OK
{
  "_id": "user_id",
  "email": "user@example.com",
  "firstName": "Updated",
  "lastName": "Name",
  "role": "admin",
  "isActive": false,
  "updatedAt": "2026-05-22T11:00:00Z"
}
```

### Delete User

```http
DELETE /users/{userId}
Required Roles: superadmin, admin

Response: 200 OK
{
  "message": "User deleted successfully"
}
```

## Products

### List Products

```http
GET /products?page=1&limit=20&store=interior&status=active&search=sofa

Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 20)
  - store: string (interior|exterior) - optional
  - status: string (active|draft|archived) - optional
  - search: string - optional

Response: 200 OK
{
  "products": [
    {
      "_id": "product_id",
      "name": "Luxury Sofa",
      "slug": "luxury-sofa",
      "store": "interior",
      "category": "Furniture",
      "basePrice": 2500,
      "stock": 15,
      "status": "active",
      "createdAt": "2026-05-20T10:00:00Z",
      "updatedAt": "2026-05-22T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "pages": 3
  }
}
```

### Create Product

```http
POST /products
Content-Type: application/json
Required Roles: superadmin, admin

{
  "name": "New Product",
  "slug": "new-product",
  "description": "Detailed description",
  "shortDescription": "Short desc",
  "store": "interior",
  "category": "Decor",
  "basePrice": 1500,
  "stock": 20,
  "customizable": true,
  "status": "active"
}

Response: 201 Created
{
  "_id": "product_id",
  "name": "New Product",
  "slug": "new-product",
  "store": "interior",
  "basePrice": 1500,
  "stock": 20,
  "status": "active",
  "createdAt": "2026-05-22T10:00:00Z"
}
```

### Update Product

```http
PUT /products/{productId}
Content-Type: application/json
Required Roles: superadmin, admin

{
  "basePrice": 2000,
  "stock": 25,
  "status": "active"
}

Response: 200 OK
{
  "_id": "product_id",
  "name": "New Product",
  "basePrice": 2000,
  "stock": 25,
  "status": "active",
  "updatedAt": "2026-05-22T11:00:00Z"
}
```

### Delete Product

```http
DELETE /products/{productId}
Required Roles: superadmin, admin

Response: 200 OK
{
  "message": "Product deleted successfully"
}
```

## Inquiries

### List Inquiries

```http
GET /inquiries?page=1&limit=20&status=pending

Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 20)
  - status: string (pending|contacted|quoted|confirmed|completed|cancelled) - optional

Response: 200 OK
{
  "inquiries": [
    {
      "_id": "inquiry_id",
      "inquiryNumber": "INQ-001",
      "user": {
        "firstName": "John",
        "lastName": "Doe",
        "email": "john@example.com"
      },
      "status": "pending",
      "subtotal": 5000,
      "adminNotes": "Waiting for customer follow-up",
      "quotedPrice": null,
      "createdAt": "2026-05-22T10:00:00Z",
      "updatedAt": "2026-05-22T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 23,
    "pages": 2
  }
}
```

### Update Inquiry

```http
PUT /inquiries/{inquiryId}
Content-Type: application/json
Required Roles: superadmin, admin, manager

{
  "status": "quoted",
  "quotedPrice": 5500,
  "adminNotes": "Quote sent to customer"
}

Response: 200 OK
{
  "_id": "inquiry_id",
  "inquiryNumber": "INQ-001",
  "status": "quoted",
  "quotedPrice": 5500,
  "adminNotes": "Quote sent to customer",
  "updatedAt": "2026-05-22T11:00:00Z"
}
```

## Customizations

### List Customizations

```http
GET /customizations?page=1&limit=20&status=pending

Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 20)
  - status: string (pending|reviewing|quoted|approved|in_production|completed) - optional

Response: 200 OK
{
  "requests": [
    {
      "_id": "custom_id",
      "requestNumber": "CUST-001",
      "user": {
        "firstName": "Jane",
        "lastName": "Smith",
        "email": "jane@example.com"
      },
      "status": "pending",
      "estimatedPrice": 3000,
      "createdAt": "2026-05-22T10:00:00Z",
      "updatedAt": "2026-05-22T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 12,
    "pages": 1
  }
}
```

### Update Customization

```http
PUT /customizations/{customizationId}
Content-Type: application/json
Required Roles: superadmin, admin, manager

{
  "status": "quoted",
  "estimatedPrice": 3500,
  "estimatedDelivery": "2026-06-15",
  "adminNotes": "Quote prepared"
}

Response: 200 OK
{
  "_id": "custom_id",
  "requestNumber": "CUST-001",
  "status": "quoted",
  "estimatedPrice": 3500,
  "adminResponse": {
    "message": "Quote prepared",
    "finalPrice": 3500,
    "estimatedDelivery": "2026-06-15",
    "respondedAt": "2026-05-22T11:00:00Z"
  },
  "updatedAt": "2026-05-22T11:00:00Z"
}
```

## Error Responses

### 400 Bad Request

```json
{
  "error": "Invalid input parameters"
}
```

### 401 Unauthorized

```json
{
  "error": "Unauthorized: No session found"
}
```

### 403 Forbidden

```json
{
  "error": "Forbidden: Admin access required"
}
```

### 404 Not Found

```json
{
  "error": "User not found"
}
```

### 500 Internal Server Error

```json
{
  "error": "Internal server error"
}
```

## Response Headers

```
Content-Type: application/json
X-Total-Count: 150 (total items if applicable)
```

## Rate Limiting

Not currently implemented. Consider adding:

- 100 requests per minute per IP
- 1000 requests per hour per user

## Pagination

- Default limit: 20
- Max limit: 100
- Total items: returned in response
- Pages calculation: `Math.ceil(total / limit)`

## Status Codes

- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Versioning

Current version: v1 (implicit)
Future: Consider `/api/v2/admin/...` for versioning
