# API Documentation

This document describes the API endpoints used by the Gbewa Restaurant Management System.

## Base URL
```
http://localhost:8000/api
```

## Authentication
All API endpoints require authentication using Bearer tokens.

```javascript
Headers: {
  'Authorization': 'Bearer <token>',
  'Content-Type': 'application/json'
}
```

## API Endpoints

### Authentication

#### POST /auth/login/
Login with email and password.

**Request:**
```json
{
  "email": "string",
  "password": "string",
  "user_type": "restaurant_staff"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "auth_token": "string",
  "user_id": 1,
  "username": "string",
  "email": "string",
  "first_name": "string",
  "last_name": "string",
  "phone_number": "string",
  "user_type": "restaurant_staff",
  "staff_details": {
    "restaurant": 1,
    "role": "manager|staff"
  }
}
```

#### POST /auth/register/
Register a new restaurant staff member.

**Request:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "phone": "string",
  "address": "string"
}
```

### Orders

#### GET /restaurant/{restaurant_id}/orders/
Get orders for a specific restaurant.

**Query Parameters:**
- `status` (optional): Filter by order status
- `date_from` (optional): Filter orders from this date
- `date_to` (optional): Filter orders to this date
- `limit` (optional): Limit number of results
- `page` (optional): Page number for pagination

**Response:**
```json
{
  "results": [
    {
      "id": 13,
      "restaurant_name": "AMALWorks",
      "total_amount": "3610.00",
      "status": "accepted",
      "created_at": "2025-07-07T00:55:26.281211Z",
      "updated_at": "2025-07-07T00:55:26.291053Z",
      "order_date": "2025-07-07T00:55:26.281211Z",
      "items": [
        {
          "id": 16,
          "menu_item": {
            "id": 1,
            "name": "Yummy burger",
            "price": "1200.00",
            "description": "yummy",
            "image": "http://localhost:8000/media/menu_item_images/image.png"
          },
          "quantity": 3,
          "unit_price": "1200.00",
          "selected_options": [
            {
              "id": 16,
              "option_name": "Size",
              "option_choices": [
                {
                  "id": 11,
                  "choice_name": "Large",
                  "choice_price_impact": "200.00"
                }
              ],
              "price_impact": "200.00"
            }
          ]
        }
      ],
      "special_instructions": "string (optional)"
    }
  ],
  "count": 1,
  "next": null,
  "previous": null,
  "page": 1,
  "total_pages": 1
}
```

#### PUT /restaurant/{restaurant_id}/orders/{order_id}/status/
Update order status.

**Request:**
```json
{
  "status": "pending|accepted|confirmed|preparing|ready|picked_up|delivered|cancelled"
}
```

**Response:**
```json
{
  "message": "Order status updated successfully",
  "order": {
    "id": 13,
    "status": "preparing",
    "updated_at": "2025-07-07T01:00:00.000000Z"
  }
}
```

### Analytics

#### GET /restaurant/{restaurant_id}/analytics/dashboard/
Get dashboard statistics for managers.

**Response:**
```json
{
  "total_orders": 150,
  "total_revenue": 45000.00,
  "pending_orders": 8,
  "today_orders": 12,
  "today_revenue": 3600.00,
  "average_order_value": 300.00,
  "top_selling_items": [
    {
      "menu_item": {
        "id": 1,
        "name": "Yummy burger",
        "price": "1200.00",
        "description": "yummy"
      },
      "total_orders": 45,
      "total_revenue": 54000.00
    }
  ]
}
```

#### GET /restaurant/{restaurant_id}/analytics/revenue/
Get revenue analytics for a specific period.

**Query Parameters:**
- `period`: "daily|weekly|monthly"
- `start_date` (optional): Start date for the period
- `end_date` (optional): End date for the period

**Response:**
```json
{
  "period": "weekly",
  "data": [
    {
      "date": "2025-07-01",
      "revenue": 2500.00,
      "orders": 8
    }
  ],
  "total_revenue": 17500.00,
  "total_orders": 56,
  "growth_percentage": 12.5
}
```

### Menu Management

#### GET /restaurant/{restaurant_id}/menu/
Get menu items for a restaurant.

**Query Parameters:**
- `category` (optional): Filter by category
- `is_available` (optional): Filter by availability
- `search` (optional): Search by name

**Response:**
```json
{
  "results": [
    {
      "id": 1,
      "name": "Yummy burger",
      "description": "Delicious burger",
      "price": "1200.00",
      "category": "Burgers",
      "is_available": true,
      "image": "http://localhost:8000/media/menu_items/image.png",
      "created_at": "2025-07-07T00:00:00.000000Z",
      "updated_at": "2025-07-07T00:00:00.000000Z"
    }
  ]
}
```

#### POST /restaurant/{restaurant_id}/menu/
Create a new menu item.

**Request:**
```json
{
  "name": "string",
  "description": "string",
  "price": "decimal",
  "category": "string",
  "is_available": true,
  "image": "file (optional)"
}
```

#### PUT /restaurant/{restaurant_id}/menu/{item_id}/
Update a menu item.

#### DELETE /restaurant/{restaurant_id}/menu/{item_id}/
Delete a menu item.

### Restaurant Settings

#### GET /restaurant/{restaurant_id}/
Get restaurant details.

**Response:**
```json
{
  "id": 1,
  "name": "AMALWorks",
  "description": "Great food delivery",
  "phone": "+234123456789",
  "address": "123 Main Street, Lagos",
  "opening_hours": "9:00 AM - 10:00 PM",
  "cuisine_type": "Fast Food",
  "is_active": true,
  "image": "http://localhost:8000/media/restaurants/image.png",
  "created_at": "2025-07-07T00:00:00.000000Z",
  "updated_at": "2025-07-07T00:00:00.000000Z"
}
```

#### PUT /restaurant/{restaurant_id}/
Update restaurant settings.

**Request:**
```json
{
  "name": "string",
  "description": "string",
  "phone": "string",
  "address": "string",
  "opening_hours": "string",
  "cuisine_type": "string",
  "is_active": true
}
```

## Order Status Flow

The order status follows this flow:

1. **pending** → **accepted** (Restaurant accepts the order)
2. **accepted** → **preparing** (Restaurant starts preparing)
3. **preparing** → **ready** (Order is ready for pickup)
4. **ready** → **delivered** (Order is delivered)

Alternative flows:
- **pending** → **cancelled** (Order can be cancelled when pending)
- **ready** → **picked_up** → **delivered** (For pickup orders)

## Error Responses

All endpoints return consistent error responses:

```json
{
  "message": "Error description",
  "status": 400,
  "errors": {
    "field_name": ["Field-specific error message"]
  }
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

## Rate Limiting

API requests are rate-limited to:
- 100 requests per minute for authenticated users
- 20 requests per minute for unauthenticated users

## Data Types

### Order Status
```typescript
enum OrderStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  PICKED_UP = 'picked_up',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}
```

### Staff Role
```typescript
enum StaffRole {
  STAFF = 'staff',
  MANAGER = 'manager'
}
```

### Payment Status
```typescript
enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}
```
