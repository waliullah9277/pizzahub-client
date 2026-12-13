# PizzaHub

PizzaHub is a full-stack pizza marketplace platform where customers can explore and order pizzas, vendors can manage their menus and orders, and administrators can manage users, menus, and platform activities.

## Live Website

[PizzaHub – Live Demo](https://pizzahub-client-rosy.vercel.app/)

## User Roles

PizzaHub supports three types of users:

### 1. Customer

- Browse available pizzas.
- Search, filter, and sort menu items.
- View pizza details.
- Add items to favorites.
- Place and manage orders.
- Track order status.
- Submit reviews and ratings.
- Manage personal profile.

### 2. Vendor

- Access a dedicated vendor dashboard.
- Add, update, and delete menu items.
- Upload menu images.
- Submit menu items for admin approval.
- Manage incoming customer orders.
- Update order status.
- View dashboard statistics and charts.
- Upgrade to Premium through Stripe.

#### Vendor Subscription Plans

| Feature | Free Plan | Premium Plan |
|---|---|---|
| Menu item limit | 3 items | Unlimited |
| Menu management | Yes | Yes |
| Order management | Yes | Yes |
| Premium subscription | No | Yes |

The Free Plan allows a maximum of 3 menu items. Both pending and approved items count toward this limit. Vendors must upgrade to Premium to add more items.

### 3. Admin

- Access the admin dashboard.
- Manage customers and vendors.
- Block or unblock users.
- Review submitted menu items.
- Approve or reject menu submissions.
- Monitor platform activities.
- View dashboard statistics.

## Features

- Role-based authentication and authorization.
- Separate dashboards for customers, vendors, and administrators.
- Dynamic menu browsing.
- Search, filtering, and sorting functionality.
- Menu image upload using ImgBB.
- Admin-controlled menu approval system.
- Customer ordering system.
- Vendor order management.
- Order status tracking.
- Favorites and review system.
- Vendor Premium subscription using Stripe Checkout.
- Dashboard statistics and charts.
- Responsive user interface.
- Toast notifications and loading states.
- Protected frontend routes and backend API endpoints.

## Technology Stack

### Frontend

- Next.js
- React
- JavaScript / TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Sonner

### Backend

- Node.js
- Express.js
- MongoDB

### Authentication and Security

- Better Auth
- JWT
- Role-based middleware

### Payment Integration

- Stripe Checkout

### Image Hosting

- ImgBB

### Deployment

- Vercel (Frontend)
- Backend hosting: Add your deployment provider.
- MongoDB Atlas (if applicable)

## Project Architecture

PizzaHub follows a separate frontend and backend architecture.

```text
PizzaHub/
│
├── pizzahub-client/
│   ├── app/
│   ├── components/
│   ├── services/
│   ├── hooks/
│   ├── lib/
│   └── public/
│
└── pizzahub-server/
    ├── routes/
    ├── middleware/
    ├── controllers/
    ├── config/
    └── index.js
```

Note: This is a conceptual architecture. Adjust the folder names according to the actual project structure.

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB database
- Git

### 1. Clone the Repositories

#### Frontend

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
cd pizzahub-client
npm install
```

#### Backend

```bash
git clone YOUR_SERVER_REPOSITORY_URL
cd pizzahub-server
npm install
```

Replace the repository URL placeholders with your actual GitHub repository URLs.

### 2. Configure Environment Variables

Create a `.env.local` file in the frontend project and a `.env` file in the backend project.

#### Frontend Environment Variables

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_APP_URL=
```

#### Backend Environment Variables

```env
STRIPE_SECRET_KEY=
STRIPE_PRICE_ID=
STRIPE_WEBHOOK_SECRET=
```

Add the actual MongoDB, Better Auth, and ImgBB environment variable names and values according to your project configuration.

**Important:** Never commit secret keys or private credentials to GitHub.

### 3. Run the Frontend

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:3000
```

### 4. Run the Backend

```bash
npm run dev
```

Use the actual backend script defined in your `package.json`. If the project does not have a `dev` script, use the configured start command.

## Important Workflows

### Menu Submission and Approval

1. A vendor creates a menu item.
2. The submitted item receives a pending status.
3. The admin reviews the submission.
4. The admin approves or rejects the item.
5. Approved items become available for customers.

### Customer Ordering

1. Customers browse available menu items.
2. Customers select a pizza and place an order.
3. Vendors receive the order.
4. Vendors process the order and update its status.
5. Customers can follow the order progress.

### Premium Subscription

1. A vendor reaches the Free Plan menu limit.
2. The vendor is redirected to the subscription page.
3. The vendor proceeds through Stripe Checkout.
4. After successful payment confirmation, the Premium plan is activated.

## Security and Authorization

PizzaHub uses authentication and role-based authorization to protect platform resources.

- Protected API routes require valid authentication.
- Role-specific permissions are enforced on the backend.
- Vendors can manage their own menu items and orders.
- Customers can access their own order information.
- Administrative operations are restricted to authorized administrators.
- Sensitive payment credentials are stored in environment variables.

## Challenges and Implementation

Some important challenges addressed during development:

- Implementing role-based authentication and authorization.
- Managing separate dashboards for different user roles.
- Building a menu approval workflow.
- Enforcing Free and Premium vendor subscription limits.
- Integrating Stripe Checkout for subscriptions.
- Managing customer orders and vendor order processing.
- Protecting backend routes and validating user permissions.
- Synchronizing frontend states with backend responses.

## Deployment

**Live Application:**

https://pizzahub-client-rosy.vercel.app/


## Future Improvements

- Real-time order notifications.
- Advanced analytics for vendors and administrators.
- Improved payment and subscription management.
- More advanced search and recommendation features.
- Additional security and performance optimizations.
